#!/usr/bin/env bash
# Syntéza všech zvuků videa přes ffmpeg (žádné cizí nahrávky, žádná licencovaná hudba).
# Výstup: public/audio/*.wav (48 kHz). Spouští se automaticky v `npm run audio`.
#
# Hlas taglinu:
#   - existuje-li assets/voice/tagline.wav, použije se beze změn jako public/audio/voice.wav
#     (časy slov pro titulky pak uprav v src/copy.ts → STING.words[].at);
#   - jinak se vygeneruje lokálně přes Piper TTS (en_US-ryan-high), zpomalí a sníží o ~3 půltóny.
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=public/audio
mkdir -p "$OUT" assets/voice
SR=48000
FF="ffmpeg -hide_banner -loglevel error -y"

# ── Hlas ─────────────────────────────────────────────────────────────────
# Odsazení slov (s) musí sedět s STING.words[].at v src/copy.ts (relativně k začátku hlasu).
W_FAST=0.00; W_SAFE=0.85; W_REL=1.70
if [[ -f assets/voice/tagline.wav ]]; then
  echo "hlas: assets/voice/tagline.wav (dodaný)"
  $FF -i assets/voice/tagline.wav -ar $SR -ac 2 "$OUT/voice.wav"
else
  PIPER=.venv/bin/python
  MODEL=.piper/en_US-ryan-high.onnx
  if [[ ! -x $PIPER || ! -f $MODEL ]]; then
    echo "Chybí Piper. Viz README (sekce Hlas)." >&2; exit 1
  fi
  echo "hlas: Piper en_US-ryan-high"
  for w in Fast Safe Reliable; do
    echo "$w." | $PIPER -m piper -m $MODEL --length-scale 1.2 --sentence-silence 0 -f "assets/voice/raw-$w.wav" 2>/dev/null
    # -3 půltóny (asetrate ×0.84 zároveň zpomalí), plnější spodek, lehký prostor.
    $FF -i "assets/voice/raw-$w.wav" -af "asetrate=22050*0.84,aresample=$SR,lowshelf=g=4:f=180,highshelf=g=-3:f=6000,aecho=0.8:0.5:60|140:0.18|0.10,apad=pad_dur=0.6" \
      -ac 2 -ar $SR "assets/voice/proc-$w.wav"
  done
  $FF -i assets/voice/proc-Fast.wav -i assets/voice/proc-Safe.wav -i assets/voice/proc-Reliable.wav -filter_complex \
    "[0]adelay=$(awk "BEGIN{print $W_FAST*1000}")|$(awk "BEGIN{print $W_FAST*1000}")[a];\
     [1]adelay=$(awk "BEGIN{print $W_SAFE*1000}")|$(awk "BEGIN{print $W_SAFE*1000}")[b];\
     [2]adelay=$(awk "BEGIN{print $W_REL*1000}")|$(awk "BEGIN{print $W_REL*1000}")[c];\
     [a][b][c]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=7" -ar $SR "$OUT/voice.wav"
fi

# ── SFX ──────────────────────────────────────────────────────────────────
# Woosh: filtrovaný šum s rozevřením pásma.
$FF -f lavfi -i "anoisesrc=d=0.9:c=pink:r=$SR:a=0.6" -af \
  "bandpass=f=900:w=1.4,afade=t=in:d=0.35:curve=exp,afade=t=out:st=0.4:d=0.5,volume=2.2" "$OUT/whoosh.wav"

# Zastavení uploadu: sestupný tón + krátký šumový „škrt“.
$FF -f lavfi -i "aevalsrc='0.55*sin(2*PI*(520*t-420*t*t))*exp(-3.2*t)':d=0.7:s=$SR" \
    -f lavfi -i "anoisesrc=d=0.12:c=white:r=$SR:a=0.35" -filter_complex \
  "[1]highpass=f=2500,afade=t=out:d=0.12[n];[0][n]amix=inputs=2:normalize=0,lowpass=f=5000" "$OUT/stop.wav"

# Pop (karty, pilulky): krátký sinus s rychlým útlumem.
$FF -f lavfi -i "aevalsrc='0.5*sin(2*PI*(700+500*exp(-30*t))*t)*exp(-22*t)':d=0.25:s=$SR" "$OUT/pop.wav"

# Klik myši.
$FF -f lavfi -i "anoisesrc=d=0.04:c=white:r=$SR:a=0.8" -af "highpass=f=1800,afade=t=out:d=0.04,volume=1.4" "$OUT/click.wav"

# Klávesa (psaní adresy).
$FF -f lavfi -i "anoisesrc=d=0.05:c=pink:r=$SR:a=0.7" -af "bandpass=f=3200:w=1,afade=t=out:d=0.05" "$OUT/key.wav"

# Štít: vzestupné arpeggio (C5–E5–G5–C6) se zvonivým doznivem.
$FF -f lavfi -i "aevalsrc='0.22*(sin(2*PI*523.25*t)*exp(-4*t)+gt(t,0.09)*sin(2*PI*659.25*(t-0.09))*exp(-4*(t-0.09))+gt(t,0.18)*sin(2*PI*783.99*(t-0.18))*exp(-4*(t-0.18))+gt(t,0.27)*sin(2*PI*1046.5*(t-0.27))*exp(-3*(t-0.27)))':d=1.6:s=$SR" \
  -af "aecho=0.8:0.6:120:0.25" "$OUT/shield.wav"

# Tick počítadla.
$FF -f lavfi -i "aevalsrc='0.25*sin(2*PI*1800*t)*exp(-90*t)':d=0.05:s=$SR" "$OUT/tick.wav"

# ── Sting: hluboký akord D (D1 A1 D2 F#2 A2 D3) s náběhem a dlouhým doznivem ──
$FF -f lavfi -i "aevalsrc='(1-exp(-6*t))*exp(-0.55*t)*(0.30*sin(2*PI*36.71*t)+0.26*sin(2*PI*55.0*t)+0.22*sin(2*PI*73.42*t)+0.14*sin(2*PI*92.5*t)+0.12*sin(2*PI*110.0*t)+0.09*sin(2*PI*146.83*t)+0.05*sin(2*PI*147.3*t)+0.04*sin(2*PI*220.6*t))':d=6:s=$SR" \
  -af "lowpass=f=1800,aecho=0.8:0.7:180|400:0.3|0.2,afade=t=out:st=4.6:d=1.4,loudnorm=I=-16:TP=-2" -ac 2 -ar $SR "$OUT/sting.wav"

# ── Podklad ──────────────────────────────────────────────────────────────
# Tmavý pulz (scény 1–2, 8 s): tlukot srdce ~60 BPM + hluboký dron.
$FF -f lavfi -i "aevalsrc='0.6*sin(2*PI*48*t)*exp(-14*mod(t,1))+0.35*sin(2*PI*44*(t-0.22))*exp(-16*mod(t-0.22,1))*gt(mod(t,1),0.22)+0.06*sin(2*PI*55*t)*(0.6+0.4*sin(2*PI*0.25*t))':d=8:s=$SR" \
  -af "lowpass=f=400,afade=t=in:d=0.4,afade=t=out:st=7.6:d=0.4" -ac 2 "$OUT/bed-dark.wav"

# Světlý pulz (scény 3–7, 29 s): 120 BPM kick + tiché hi-haty na dobách „a“.
$FF -f lavfi -i "aevalsrc='0.55*sin(2*PI*(52+90*exp(-40*mod(t,0.5)))*mod(t,0.5))*exp(-11*mod(t,0.5))':d=29:s=$SR" \
    -f lavfi -i "anoisesrc=d=29:c=white:r=$SR:a=0.25" -filter_complex \
  "[1]highpass=f=7000,volume='0.5*exp(-60*mod(t+0.25,0.5))':eval=frame[h];\
   [0]lowpass=f=700[k];[k][h]amix=inputs=2:normalize=0,afade=t=in:d=0.3,afade=t=out:st=28.5:d=0.5" -ac 2 "$OUT/bed-bright.wav"

echo "hotovo: $(ls $OUT | tr '\n' ' ')"

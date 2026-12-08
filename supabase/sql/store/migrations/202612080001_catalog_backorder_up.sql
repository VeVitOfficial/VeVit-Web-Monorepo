-- Whole sourcing catalog goes on sale as "na objednávku" (backorder): nothing is on stock yet,
-- goods are ordered from the supplier after payment. Applied to VeVit-database on 2026-12-08.
UPDATE store_products SET is_sellable = TRUE, allow_backorder = TRUE WHERE is_active = TRUE AND type = 'physical';

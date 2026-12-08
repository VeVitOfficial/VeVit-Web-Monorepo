-- Restores the prices saved before 202612090002_reprice_catalog_up.sql.
UPDATE store_products p SET price = b.price, sale_price = b.sale_price
FROM store_price_backup_20261209 b WHERE p.id = b.id;

UPDATE store_products SET is_sellable = FALSE, allow_backorder = FALSE WHERE is_active = TRUE AND type = 'physical';

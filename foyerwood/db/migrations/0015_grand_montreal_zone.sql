-- Foyerwood — Canada: deliver only in Greater Montreal (Montreal, Laval, Longueuil, Lanaudière, Laurentides).
-- The postal prefixes are editable in Administration → Zones de livraison.
alter table delivery_zones add column if not exists included_postal_prefixes jsonb not null default '[]'::jsonb;

update delivery_zones
set name = 'Grand Montréal',
    region_codes = '["QC"]'::jsonb,
    excluded_postal_prefixes = '[]'::jsonb,
    included_postal_prefixes = '["H","J4","J0K","J5M","J5T","J5W","J5X","J5Y","J5Z","J6A","J6E","J6V","J6W","J6X","J6Y","J0R","J0T","J7A","J7B","J7C","J7E","J7G","J7H","J7J","J7K","J7L","J7M","J7N","J7P","J7R","J7Y","J7Z","J8A","J8B","J8C","J8E","J8H"]'::jsonb,
    lead_time_days_min = coalesce(lead_time_days_min, 3),
    lead_time_days_max = coalesce(lead_time_days_max, 7),
    remote_area_note = '{"fr": "Secteurs desservis : Montréal, Laval, Longueuil, Lanaudière et Laurentides. Entrez votre code postal pour vérifier.", "en": "Areas served: Montreal, Laval, Longueuil, Lanaudière and the Laurentians. Enter your postal code to check."}'::jsonb,
    updated_at = now()
where market_id = 'ca' and region_codes @> '["QC"]'::jsonb;

-- Ontario is not served for now.
update delivery_zones set active = false, updated_at = now()
where market_id = 'ca' and region_codes @> '["ON"]'::jsonb and not region_codes @> '["QC"]'::jsonb;

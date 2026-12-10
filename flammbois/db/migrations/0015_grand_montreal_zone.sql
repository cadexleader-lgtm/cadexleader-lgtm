-- Delivery zones can be limited to postal prefixes.
alter table delivery_zones add column if not exists included_postal_prefixes jsonb not null default '[]'::jsonb;

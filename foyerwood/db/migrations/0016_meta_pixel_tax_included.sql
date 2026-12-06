-- Foyerwood — Meta Pixel ID (loaded only after cookie consent) and tax-inclusive prices for Canada.
insert into site_settings (key, value) values ('tracking', '{"metaPixelId": "1109987075350865"}'::jsonb)
on conflict (key) do update set value = site_settings.value || '{"metaPixelId": "1109987075350865"}'::jsonb, updated_at = now();

update markets
set prices_include_tax = true,
    tax_note = '{"fr": "Prix taxes incluses.", "en": "Prices include taxes."}'::jsonb,
    updated_at = now()
where id = 'ca';

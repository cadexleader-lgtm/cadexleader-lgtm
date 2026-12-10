-- Flammbois — company contacts given by the owner: e-mail flammbois@gmail.com,
-- WhatsApp, SMS and calls on +49 163 4503566 (France and Germany).
-- Applied once; they can be changed later in Administration → Réglages.
update markets
set whatsapp_number = '+49 163 4503566',
    contact_phone = '+49 163 4503566',
    contact_email = 'flammbois@gmail.com',
    updated_at = now()
where id in ('fr', 'de');
insert into site_settings (key, value) values ('company', '{}'::jsonb) on conflict (key) do nothing;
update site_settings
set value = jsonb_set(value, '{email}', to_jsonb('flammbois@gmail.com'::text)), updated_at = now()
where key = 'company';

-- Foyerwood — official contact e-mail confirmed by the owner: firewoodoffical@gmail.com
-- (spelled "offical", no "i"; this also undoes the wrong "typo fix" of migration 0012).
insert into site_settings (key, value) values ('company', '{}'::jsonb) on conflict (key) do nothing;
update site_settings
set value = jsonb_set(value, '{email}', to_jsonb('firewoodoffical@gmail.com'::text)), updated_at = now()
where key = 'company';
update markets set contact_email = 'firewoodoffical@gmail.com', updated_at = now() where id = 'ca';

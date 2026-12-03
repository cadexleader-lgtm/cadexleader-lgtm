-- Foyerwood — the UK company is not the Canadian supplier: remove it from the legal pages.
-- The real partner supplier will be entered once the agreement is confirmed.
update site_settings
set value = value || jsonb_build_object('supplierName', '', 'supplierRegistration', '', 'supplierAddress', '', 'supplierWebsite', ''),
    updated_at = now()
where key = 'company' and value->>'supplierName' ilike '%Zebra Renewables%';

-- Typo in the company e-mail (missing "i") and a wrong value in "publication manager".
update site_settings
set value = jsonb_set(value, '{email}', to_jsonb('firewoodofficial@gmail.com'::text)), updated_at = now()
where key = 'company' and lower(value->>'email') = 'firewoodoffical@gmail.com';
update site_settings
set value = jsonb_set(value, '{publisher}', to_jsonb(''::text)), updated_at = now()
where key = 'company' and value->>'publisher' ilike 'législation applicable%';
update markets set contact_email = 'firewoodofficial@gmail.com', updated_at = now()
where lower(contact_email) = 'firewoodoffical@gmail.com';

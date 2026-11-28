-- Foyerwood — partner supplier confirmed by the owner (supplies and delivers the wood).
-- Editable in Administration → Réglages → Entreprise → Fournisseur partenaire.
insert into site_settings (key, value) values ('company', '{}'::jsonb) on conflict (key) do nothing;
update site_settings
set value = value || jsonb_build_object(
      'supplierName', 'Zebra Renewables Ltd (Firewood.co.uk)',
      'supplierRegistration', 'Company No. 11771488, Royaume-Uni',
      'supplierAddress', 'Europa House, 18 Wadsworth Road, Perivale, UB6 7JD, Royaume-Uni',
      'supplierWebsite', 'https://www.firewood.co.uk'
    ),
    updated_at = now()
where key = 'company';

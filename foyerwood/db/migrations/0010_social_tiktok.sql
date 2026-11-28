-- Foyerwood — official TikTok account (requested by the owner). Editable in Administration → Réglages.
insert into site_settings (key, value) values ('social', '{"tiktok": "https://www.tiktok.com/@foyer.wood"}'::jsonb)
on conflict (key) do update set value = site_settings.value || '{"tiktok": "https://www.tiktok.com/@foyer.wood"}'::jsonb, updated_at = now();

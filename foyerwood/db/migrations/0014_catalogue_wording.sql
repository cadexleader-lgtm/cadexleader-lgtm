-- Foyerwood — catalogue wording for Quebec customers.

-- 1. One cord is enough for a first order (was 2 minimum).
update products set min_qty = 1, updated_at = now()
where market_id = 'ca' and unit = 'face_cord' and min_qty > 1;

-- 2. "Firewood" also holds pine (a softwood): the category text no longer says "hardwood only".
update product_categories
set description = jsonb_build_object(
  'fr', 'Bûches de bois franc (chêne, érable, bouleau, frêne) et de pin, fendues et séchées, prêtes à brûler dans votre poêle, insert ou foyer.',
  'en', 'Split hardwood (oak, maple, birch, ash) and pine logs, seasoned and ready to burn in your stove, insert or fireplace.')
where id = 'firewood' and description->>'fr' ilike 'Bûches de feuillus%';

-- 3. Quebec customers say "corde", not "face cord", in French texts.
update products set
  description = jsonb_set(description, '{fr}', to_jsonb(replace(replace(description->>'fr', 'Vendu à la face cord (corde de 16 po)', 'Vendu à la corde (4 pi × 8 pi, bûches de 16 po)'), 'face cord', 'corde'))),
  updated_at = now()
where market_id = 'ca' and description->>'fr' ilike '%face cord%';
update products set
  short_description = jsonb_set(short_description, '{fr}', to_jsonb(replace(short_description->>'fr', 'face cord', 'corde'))),
  updated_at = now()
where market_id = 'ca' and short_description->>'fr' ilike '%face cord%';

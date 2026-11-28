-- Foyerwood — calls also go to the shop's WhatsApp number (requested by the owner).
-- Applied once; it can be changed later in Administration → Réglages.
update markets set contact_phone = '+1 581 905 2520', updated_at = now() where id = 'ca';

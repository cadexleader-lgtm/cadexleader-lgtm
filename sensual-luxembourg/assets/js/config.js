/* =========================================================
   Sensual Luxembourg — CONFIGURATION
   Le seul fichier à modifier pour brancher le site sur l'activité réelle.
   (Les massages, durées et prix se modifient directement dans index.html :
    attributs data-prices="durée:prix,durée:prix" de chaque carte.)
   ========================================================= */
window.SL_CONFIG = {
  // Numéro WhatsApp au format international, sans "+" ni espaces. Ex. "352621123456"
  // Astuce démo : mettez votre propre numéro pour montrer le parcours complet au client.
  whatsapp: "33773804983",
  whatsappDisplay: "+33 7 73 80 49 83",            // Affichage : "+352 621 123 456"
  email: "sensualluxembourg@gmail.com",                      // "contact@sensual-luxembourg.lu"
  // Numéro pour les appels et SMS (format international avec "+"). Vide = lignes masquées.
  phone: "+33773804983",                      // "+352621123456"
  phoneDisplay: "+33 7 73 80 49 83",               // "+352 621 123 456"

  // Supplément de déplacement ajouté au prix (en euros)
  placeFees: { salon: 0, hotel: 50, domicile: 50 },

  // Villes où se trouvent les appartements privés de réception
  cities: ["Luxembourg-Ville", "Esch-sur-Alzette", "Ettelbruck", "Mersch", "Grevenmacher", "Differdange",
           "Dudelange", "Diekirch", "Echternach", "Wiltz", "Pétange"],

  // Horaires des créneaux proposés (heure de début). 0 et 1 = après minuit.
  slots: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00",
          "18:00", "19:00", "20:00", "21:00", "22:00", "23:00", "00:00", "01:00"],
  daysAhead: 14,                  // nombre de jours réservables
  minNoticeMinutes: 60,           // délai minimum avant un créneau
  simulateBusySlots: false,       // DÉMO : marque quelques créneaux "complet". Mettre false en production.

  // Paiement en ligne
  // Base de données (Supabase) : profils des praticiennes gérés depuis /admin.
  // La clé « publishable » est publique par nature ; les droits sont gérés côté base (RLS).
  supabase: {
    url: "https://fkhcznryvtvgkufuztxi.supabase.co",
    key: "sb_publishable_yEc7Vn2kbCVURxUyc-iDPw_PUiriYQj",
  },
};

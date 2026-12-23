/* =========================================================
   Personnalisez l'invitation ici.
   ========================================================= */
window.WEDDING = {
  prenom1: "David",
  prenom2: "Syntyche",

  // Date du mariage (AAAA-MM-JJ) et heure d'accueil
  date: "2027-02-14",
  heureAccueil: "17h30",
  accroche: "accueil des invités à 17h30",

  lieu: "Lieu de la réception",
  adresse: "Adresse complète, Kinshasa",
  lienItineraire: "",          // lien Google Maps (optionnel)
  latitude: -4.3217,           // pour la carte (optionnel)
  longitude: 15.3125,
  photoLieu: "assets/lieu.jpg",  // optionnel : sinon illustration
  // La photo de la scène est assets/scene.jpg (photo d’origine, fond prolongé)

  lettre: [
    "Chère famille, chers amis,",
    "Nous attendons ce moment depuis longtemps et nous rêvons de le vivre entouré(e)s de celles et ceux qui nous sont chers.",
    "Rejoignez-nous pour une soirée de musique, de lumière et de danse, et pour la promesse que nous allons nous faire."
  ],

  programme: [
    { heure: "17h30", titre: "Accueil", detail: "Champagne et quatuor à cordes dans le hall" },
    { heure: "18h00", titre: "Cérémonie", detail: "Nos vœux sous les lustres" },
    { heure: "19h00", titre: "Dîner", detail: "Un dîner à la lueur des bougies" },
    { heure: "21h00", titre: "Première danse", detail: "Puis la piste est à vous" },
    { heure: "23h30", titre: "Étincelles", detail: "Un départ en lumière sous les étoiles" }
  ],

  parking: "Parking gratuit à l'entrée principale toute la soirée.",

  dressCode: {
    intro: "Habillez-vous comme pour une nuit qui brille à la lueur des bougies.",
    matieres: ["Satin", "Velours", "Paillettes", "Perles"],
    couleurs: [
      { nom: "Minuit", hex: "#14151c" },
      { nom: "Bordeaux", hex: "#4a0a14" },
      { nom: "Rubis", hex: "#9b1120" },
      { nom: "Champagne", hex: "#d9a066" },
      { nom: "Or", hex: "#c98a2b" }
    ],
    elle: "Robes longues en satin, velours ou paillettes. Les perles sont les bienvenues.",
    lui: "Costume ou smoking sombre, cravate ou nœud papillon.",
    note: "Le blanc et l'ivoire sont réservés à la mariée."
  },

  notes: [
    { titre: "Une soirée entre adultes", texte: "Nous aimons vos enfants, mais cette soirée est prévue pour les adultes uniquement." }
  ],

  // Choix de boisson proposé dans la réponse
  boissons: ["Champagne", "Vin rouge", "Vin blanc", "Bière", "Jus de fruits", "Soda / eau"],

  // Accès par QR code : changez le sel avant d'envoyer les premiers liens, puis n'y touchez plus.
  prefixeCode: "DS27",
  sel: "changez-moi-2027",
  invitéParDefaut: { nom: "Notre invité(e)", places: 1, table: "" },

  dateLimiteRSVP: "15 janvier 2027",
  whatsappRSVP: "",            // ex. "243810000000" ; vide = réponse gardée sur le téléphone
  moisAvant: 0                 // le calendrier montre directement le mois du mariage
};

# wedding_sylo

Invitation de mariage interactive rouge et or (HTML/CSS/JS, sans dépendance).

## Parcours
1. Ouverture : ruban doré et sceau de cire rouge au logo posés sur le rideau ; un toucher brise le sceau et ouvre le rideau.
2. Le rideau de scène s'ouvre sur la photo des mariés et son fond rouge d'origine.
3. Enveloppe en dentelle : la lettre en sort et se pose, lisible.
4. « Réservez la date » : calendrier à feuilleter jusqu'au jour J, ajout au calendrier (.ics).
5. Programme de la soirée, lieu (itinéraire + carte), code vestimentaire, notes, RSVP.

## Personnaliser
Tout se règle dans `config.js`. Images :
- `assets/logo.webp` : logo du mariage (or, fond transparent) : coffret, cachet de l'enveloppe, pied de page ;
- `assets/scene.jpg` : photo d'origine dont le fond est prolongé vers le haut ; `assets/fond.jpg` : tissu du fond pour l'ouverture ;
- `assets/lieu.jpg` : photo du lieu dans l'arche.

## Accès par QR code
Ouvrir `invites.html` : saisir le nom (et la table si besoin), puis copier le lien ou l'envoyer par WhatsApp.
Chaque invité voit son QR code dans « Votre accès ». La liste exportée en CSV sert de contrôle à l'entrée.
Changer `sel` dans `config.js` avant d'envoyer les premiers liens, puis ne plus y toucher.

QR code : qrcode-generator (Kazuhiko Arase, licence MIT) dans `lib/`.

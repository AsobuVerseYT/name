# Boîte à Outils Dev PRO

Appli Android qui s'appuie sur **Shizuku** (débogage sans fil, sans ordinateur) pour faire,
avec une confirmation à chaque action, des choses normalement réservées à adb branché à un PC :

- **Gestionnaire d'applis avancé** : geler/dégeler, forcer l'arrêt, effacer les données,
  désinstaller, accorder/retirer une permission, actions en masse sur plusieurs applis.
- **Réglages système cachés** : animations, densité d'affichage, résolution d'écran, mode avion,
  mode sombre forcé, taux de rafraîchissement, afficher les touches, position du curseur,
  % de batterie dans la barre d'état, nom Bluetooth, mode immersif, capture d'écran réelle.
- **Tableau de bord système** en lecture seule (mémoire, batterie, temps de fonctionnement).

Des applis système protégées (`android`, `com.android.systemui`, le lanceur d'accueil actuel,
cette appli elle-même…) ne peuvent pas être gelées, désinstallées ou vidées, pour éviter de
rendre le téléphone inutilisable. Aucune action silencieuse : chaque opération sensible demande
une confirmation dans l'appli.

Téléchargement : [`devtools-shizuku.apk`](devtools-shizuku.apk)

---

## Simulation de Virus (Blague)

Fausse attaque informatique inoffensive, pour rire (canards, grille-pain, frigo...). Bandeau "SIMULATION" permanent, bouton TOUT ARRÊTER toujours visible : [`virus-blague.apk`](virus-blague.apk)

## Avant d'installer

1. Réglages → À propos du téléphone → tape 7× sur « Numéro de build » (active les options développeur)
2. Options pour les développeurs → active **Débogage sans fil** → **Jumeler l'appareil avec un code**
3. Installe **Shizuku** (F-Droid ou Play Store)
4. Dans Shizuku, choisis « Démarrer via le débogage sans fil » et entre le code
5. Ouvre cette appli et autorise-la quand elle le demande

Build debug : autorise l'installation de sources inconnues.
- 🧰 **Boîte à Outils (calc/notes/minuteur/chrono/convertisseur)** : [boite-a-outils.apk](boite-a-outils.apk)
- 🧰📢 **Boîte à Outils (avec pubs)** : [boite-a-outils-avec-pubs.apk](boite-a-outils-avec-pubs.apk)
- 🎰 **Machine à Pièces (jeu, +1 pièce par pub)** : [machine-a-pieces.apk](machine-a-pieces.apk)
- 🦍 **Tag des Singes VR (façon Gorilla Tag)** : [tag-des-singes-vr.apk](tag-des-singes-vr.apk)
- 😈 **Petite Blague (écrit dans Notes)** : [petite-blague-notes.apk](petite-blague-notes.apk)
- [Assistant Téléphone](apk/assistant-telephone.apk) — 15 outils utiles hors-ligne
- [Nettoyeur d'applis](apk/nettoyeur-applis.apk) — supprime les applis inutilisées, bouton retour via Play Store
- [Commande](apk/commande.apk) — assistant à commandes vocales/texte (réglages, applis, volume, torche…)
- [Vélo Connecté](apk/velo-connecte.apk) — vitesse/cadence/puissance/cardio via Bluetooth, historique de séances
- [Piano Rush](apk/piano-rush.apk) — rythme façon piano tiles, 4 modes + import de ton propre .mid
- [Vélo Roblox](velo-roblox.apk) — pédale pour avancer dans Roblox (joystick tenu virtuellement, calibration manuelle)
- [Piano Roblox](piano-roblox.apk) — joue automatiquement sur le piano de Roblox (import MIDI, texte dessiné, mode clavier)
- [Cube Monde VR](cubemonde-vr.apk) — construction/minage/craft en VR (Quest), multijoueur par code de partie via un serveur relais à héberger soi-même
- [Serveur relais Cube Monde VR](cubemonde-vr-server.js) ([instructions d'installation](cubemonde-vr-server-README.md)) — script Node.js à héberger toi-même sur un VPS pour le multijoueur

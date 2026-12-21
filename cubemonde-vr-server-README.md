# Serveur relais — Cube Monde VR

Ce petit programme (`server.js`) permet à plusieurs personnes de jouer ensemble à Cube Monde
VR via internet, avec un code de partie. Il n'a **aucune dépendance** à installer : seul
Node.js est nécessaire.

Il ne fait que relayer les messages entre joueurs d'une même salle (code de partie) : il ne
génère pas le monde (chaque appli le génère elle-même, toujours pareil) et ne stocke que les
blocs modifiés, pour les renvoyer aux nouveaux arrivants.

## Pourquoi c'est à toi de l'héberger

Cube Monde VR parle au serveur en **TCP brut** (pas en HTTPS/WebSocket). C'est beaucoup plus
simple à faire tenir dans une appli Android/VR écrite en C++, mais ça veut dire qu'un
hébergeur web gratuit classique (Render, Vercel, Railway...) ne convient pas : ceux-ci
n'ouvrent en général que le port 443 (HTTPS), pas un port TCP quelconque. Il faut donc une
vraie petite machine à toi avec un port ouvert sur internet. Deux options simples :

1. **Un petit serveur VPS** (le plus simple). Par exemple l'offre « Always Free » d'Oracle
   Cloud (une petite machine Linux gratuite en permanence), ou n'importe quel VPS pas cher
   (quelques euros par mois) chez un hébergeur comme Hetzner, OVH, etc.
2. **Ton propre PC ou une Raspberry Pi**, allumé en permanence, en ouvrant (« forwardant »)
   un port sur ta box/routeur internet vers cet ordinateur. Si ton adresse IP change
   régulièrement, utilise un service de DNS dynamique gratuit comme DuckDNS pour avoir un nom
   d'hôte stable (ex. `moncubemonde.duckdns.org`).

## Installation

```bash
# 1. Installer Node.js (une version récente, ex. 18 ou plus), si ce n'est pas déjà fait.
#    Sur une Debian/Ubuntu : voir https://nodejs.org (ou ton gestionnaire de paquets).

# 2. Copier le fichier server.js sur ta machine, puis :
node server.js            # écoute sur le port 9201 par défaut
node server.js 12345      # ou sur un autre port de ton choix
```

Pour que le serveur continue de tourner même après avoir fermé ton terminal :

```bash
nohup node server.js > serveur.log 2>&1 &
```

(ou utilise un gestionnaire comme `pm2`, ou un service `systemd`, si tu es à l'aise avec ça).

## Ouvrir le port

- Sur un VPS : ouvre le port choisi (par défaut 9201) dans le pare-feu du fournisseur
  (« Security List » / « Firewall rules » selon l'hébergeur).
- Sur ta box internet : configure une redirection de port (« port forwarding ») vers l'adresse
  locale de ton ordinateur.

## Dans l'appli

Au lancement de Cube Monde VR, sur l'écran de configuration, entre :
- **Adresse du serveur** : l'IP publique ou le nom d'hôte de ta machine (laisse vide pour
  jouer en solo, sans réseau).
- **Port** : celui choisi ci-dessus (9201 par défaut).
- **Code de partie** : n'importe quel mot, le même pour tous les joueurs qui veulent se
  retrouver ensemble (ex. `FAMILLE`, `ABCD`...). Des codes différents = des mondes/sessions
  séparés sur le même serveur.
- **Pseudo** : ton nom affiché aux autres joueurs.

Toute personne qui entre la même adresse, le même port et le même code de partie te rejoint
dans la même session.

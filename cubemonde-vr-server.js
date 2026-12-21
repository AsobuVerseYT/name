// Serveur relais pour Cube Monde VR.
// Aucune dépendance : seulement le module "net" intégré à Node.js. Lance-le avec :
//   node server.js [port]
// Par défaut, écoute sur le port 9201. Protocole texte brut, une ligne = un message.
// Le serveur ne fait QUE relayer : il ne génère pas le monde (chaque appli le génère pareil,
// de son côté, avec les mêmes règles) — il retient juste les blocs modifiés par salle, pour les
// renvoyer aux nouveaux arrivants, et relaie les positions des joueurs.
'use strict';
const net = require('net');

const PORT = parseInt(process.argv[2] || process.env.PORT || '9201', 10);
const MAX_LINE = 256;       // une ligne de protocole ne devrait jamais être bien plus longue
const MAX_ROOM_EDITS = 20000; // garde-fou anti-abus (une salle ne peut pas grossir indéfiniment)

/** @typedef {{ id:number, socket:net.Socket, room:string, pseudo:string, buf:string }} Client */

let nextId = 1;
/** room -> Set<Client> */
const rooms = new Map();
/** room -> Map<"x,y,z", blockId> */
const roomEdits = new Map();

function roomClients(room) {
    if (!rooms.has(room)) rooms.set(room, new Set());
    return rooms.get(room);
}
function roomEditMap(room) {
    if (!roomEdits.has(room)) roomEdits.set(room, new Map());
    return roomEdits.get(room);
}

function send(client, line) {
    try { client.socket.write(line + '\n'); } catch (e) { /* ignoré : le socket va bientôt se fermer */ }
}
function broadcast(room, line, exceptClient) {
    for (const c of roomClients(room)) {
        if (c !== exceptClient) send(c, line);
    }
}

function safeToken(s) {
    return (s || '').replace(/[^A-Za-z0-9_\-]/g, '').slice(0, 24) || 'defaut';
}

const server = net.createServer((socket) => {
    socket.setNoDelay(true);
    /** @type {Client} */
    const client = { id: nextId++, socket, room: null, pseudo: 'Joueur', buf: '' };
    console.log(`[+] connexion #${client.id} depuis ${socket.remoteAddress}`);

    socket.on('data', (data) => {
        client.buf += data.toString('utf8');
        if (client.buf.length > MAX_LINE * 20) { socket.destroy(); return; } // flood anormal : on coupe
        let nl;
        while ((nl = client.buf.indexOf('\n')) !== -1) {
            let line = client.buf.slice(0, nl).replace(/\r$/, '');
            client.buf = client.buf.slice(nl + 1);
            if (line.length > MAX_LINE) continue;
            handleLine(client, line);
        }
    });

    socket.on('close', () => {
        if (client.room) {
            roomClients(client.room).delete(client);
            broadcast(client.room, `LEFT ${client.id}`, client);
            console.log(`[-] #${client.id} a quitté la salle ${client.room}`);
        }
    });
    socket.on('error', () => { /* 'close' suit toujours 'error', rien d'autre à faire ici */ });
});

function handleLine(client, line) {
    const parts = line.split(' ');
    const kind = parts[0];

    if (kind === 'JOIN') {
        const room = safeToken(parts[1]);
        const pseudo = (parts.slice(2).join(' ') || 'Joueur').slice(0, 24).replace(/\s/g, '_') || 'Joueur';
        client.room = room; client.pseudo = pseudo;
        roomClients(room).add(client);
        send(client, `WELCOME ${client.id}`);
        for (const [key, id] of roomEditMap(room)) {
            const [x, y, z] = key.split(',');
            send(client, `BLOCK ${x} ${y} ${z} ${id}`);
        }
        broadcast(room, `JOINED ${client.id} ${pseudo}`, client);
        console.log(`[i] #${client.id} (${pseudo}) a rejoint la salle ${room} (${roomClients(room).size} joueurs)`);
    } else if (kind === 'POS' && client.room) {
        const [, x, y, z, yaw] = parts;
        if (x === undefined || y === undefined || z === undefined || yaw === undefined) return;
        broadcast(client.room, `POS ${client.id} ${x} ${y} ${z} ${yaw} ${client.pseudo}`, client);
    } else if (kind === 'BLOCK' && client.room) {
        const [, x, y, z, id] = parts;
        if (x === undefined || y === undefined || z === undefined || id === undefined) return;
        const edits = roomEditMap(client.room);
        if (edits.size < MAX_ROOM_EDITS) edits.set(`${x},${y},${z}`, id);
        broadcast(client.room, `BLOCK ${x} ${y} ${z} ${id}`, null); // y compris l'auteur : simple et idempotent
    }
}

server.listen(PORT, () => {
    console.log(`Serveur relais Cube Monde VR en écoute sur le port ${PORT}`);
});

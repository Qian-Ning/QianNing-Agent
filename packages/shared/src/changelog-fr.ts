import type { ChangelogEntry } from "./changelog.js";

export const frEntries: ChangelogEntry[] = [
  {
    version: "3.0.2",
    date: "2026-12-25",
    highlights: [
      "La revue de l’espace de travail, l’approbation des plans, le journal d’audit et la récupération des transcriptions sont plus sûrs : les commandes de diff Git ignorent les hooks, fsmonitor et assistants textconv du dépôt, l’approbation Plan/Goal suit la permission de la session propriétaire, les noms de clés d’identification sont masqués avant l’écriture d’audit, et les fins de transcription déchirées ne font plus échouer les mises à jour de messages.",
      "Les outils Windows sont plus fidèles : les objets de pipeline PowerShell utilisent le formatage de console tout en conservant stderr natif et les codes de sortie, et Read/Edit préservent l’encodage et l’ordre d’octets d’origine des fichiers UTF-16 LE/BE avec BOM.",
    ],
  },
  {
    version: "3.0.1",
    date: "2026-12-24",
    highlights: [
      "Les en-têtes de la liste de projets et de l’éditeur du canevas réservent désormais la bande de la barre de titre et passent à la ligne sur les largeurs étroites ; le titre, Importer JSON, Ouvrir l’atelier et Nouvelle vidéo restent entièrement visibles.",
      "Les nœuds image avec sortie proposent désormais l’action Nœud image-vers-vidéo dans l’inspecteur, en plus de la dérivation depuis la boîte de dialogue d’aperçu.",
    ],
  },
  {
    version: "3.0.0",
    date: "2026-12-23",
    highlights: [
      "Nouveau canevas multimédia infini : placez les images et vidéos de la bibliothèque sur un tableau visuel, rédigez les prompts dans des notes texte, reliez les images de référence et les première/dernière images vidéo, et gardez chaque rendu comme référence de bibliothèque.",
      "Composez un tableau avec sélection multiple et cadre de sélection, aligner/répartir et guides d'accrochage, cadres de groupe titrés qui se replient et se déplacent ensemble, notes texte, poignées de redimensionnement, déplacement au clavier, recherche de nœuds, rechercher/remplacer, et annuler/rétablir en une étape qui survit à la réouverture.",
      "Générez directement sur les nœuds du canevas et mettez les sélections en file via le service workbench existant : progression, nouvelles tentatives, pause/reprise, arrêt, arrêt à l'échec, et tâches en attente restaurées en pause à la réouverture.",
      "Travaillez les sorties dans une prévisualisation agrandie avec pagination, ouvrir/enregistrer/afficher dans le dossier/copier le chemin, dimensions d'image et durée de vidéo, export par lots nommé d'après le titre du nœud, et import, fusion et export JSON de tableaux complets.",
      "Les documents de canevas sont stockés dans host-core schema v31 avec contrôle optimiste de révision ; les fichiers absents de la bibliothèque deviennent des espaces réservés, l'historique d'annulation et les files d'attente sont enregistrés par canevas, et le chemin à 500 nœuds supprime les recherches linéaires répétées.",
      "Les hôtes SSH Windows peuvent s'authentifier par mot de passe via un assistant askpass lancé par l'exécutable de l'application ; le secret ne vit que dans un fichier 0600 éphémère et n'apparaît jamais sur la ligne de commande SSH.",
    ],
  },
  {
    version: "2.17.1",
    date: "2026-12-15",
    highlights: [
      "La ligne de métriques de l’hôte dans Connections se rafraîchit désormais toutes les dix secondes tant que le lien est ouvert ; la file, les approbations en attente et le RSS restent à jour.",
    ],
  },
  {
    version: "2.17.0",
    date: "2026-12-15",
    highlights: [
      "Un interrupteur d’urgence distant au niveau de l’hôte : créer `remote-control.disabled` dans le répertoire de données distant annule les tours en file, coupe les connexions actives et refuse les nouvelles ; les tours en cours et les sessions locales continuent. Supprimez le fichier pour réactiver.",
    ],
  },
  {
    version: "2.16.2",
    date: "2026-12-14",
    highlights: [
      "La carte Connections affiche l’instantané d’exploitation de l’hôte appairé — clients, sessions, tours en file, approbations en attente et RSS — et l’efface à la déconnexion.",
    ],
  },
  {
    version: "2.16.1",
    date: "2026-12-13",
    highlights: [
      "Les détails du plugin marquent une version signée du catalogue avec un badge Signed et expliquent que l’hôte vérifie la signature avant l’installation.",
    ],
  },
  {
    version: "2.16.0",
    date: "2026-12-13",
    highlights: [
      "Les paquets du marché peuvent porter une signature Ed25519 de l’éditeur. L’hôte la vérifie avant le téléchargement et épingle la clé de l’éditeur à la première installation signée ; un changement de clé ultérieur ou une mise à jour non signée est refusé. Schéma inchangé.",
    ],
  },
  {
    version: "2.15.5",
    date: "2026-12-13",
    highlights: [
      "Les plafonds de permissions distants sont désormais appliqués à la porte des outils : le tour durable fige son mode effectif et une valeur plus large ne peut jamais élargir l’exécution. Schéma v30.",
    ],
  },
  {
    version: "2.15.4",
    date: "2026-12-13",
    highlights: [
      "Supprimer un message dans une longue session reste dans host-core, sans renvoyer le reste de la transcription contre la limite de 64 Mio de la requête hôte.",
      "Le menu de la ligne de projet mesure sa hauteur avant de se placer, pour que le dernier élément reste dans la fenêtre.",
    ],
  },
  {
    version: "2.15.3",
    date: "2026-12-12",
    highlights: [
      "Les builds APK essaient d’abord des miroirs Maven Central pour qu’un runner CI partagé ne perde pas l’APK sur un HTTP 429.",
    ],
  },
  {
    version: "2.15.2",
    date: "2026-12-12",
    highlights: [
      "Les processus hôtes de plugins tournent désormais sous le modèle de permissions de Node : les écritures directes, les processus enfants, les workers et les modules natifs sont refusés ; les capacités passent toujours par le broker.",
    ],
  },
  {
    version: "2.15.1",
    date: "2026-12-11",
    highlights: [
      "Claude Code et OpenCode diffusent désormais leurs réponses, reprennent leur session enregistrée et inscrivent l’usage entrée/sortie/cache dans le transcript.",
      "OpenCode lit maintenant le vrai texte de la partie et les champs de tokens de step_finish au lieu de les perdre.",
    ],
  },
  {
    version: "2.15.0",
    date: "2026-12-11",
    highlights: [
      "Claude Code et OpenCode peuvent désormais tourner comme sessions worktree de première classe aux côtés de Codex, avec le même transcript, la recherche, l’export et Stop.",
      "Les réponses Codex arrivent dans le transcript pendant le tour, et l’adaptateur refuse les versions de CLI non prises en charge.",
      "Les worktrees peuvent appliquer leurs changements au projet sans commit ; les conflits nomment les fichiers et gardent le checkout prêt à corriger.",
    ],
  },
  {
    version: "2.14.0",
    date: "2026-12-10",
    highlights: [
      "Codex est désormais un runtime de session de premier ordre : créez une tâche Codex dans un worktree, conservez le fil entre les redémarrages et voyez les deux côtés de chaque tour dans le transcript normal. Schéma v29.",
    ],
  },
  {
    version: "2.13.0",
    date: "2026-12-09",
    highlights: [
      "Les conversations de revue Codex dans les worktrees survivent désormais à la fermeture du dialogue et au redémarrage, avec une action d’effacement. Elles restent séparées du transcript principal.",
    ],
  },
  {
    version: "2.12.0",
    date: "2026-12-08",
    highlights: [
      "La revue Codex dans les worktrees accepte désormais des questions dans le même fil. La conversation reste dans la boîte de dialogue et n’est pas enregistrée.",
    ],
  },
  {
    version: "2.11.0",
    date: "2026-12-08",
    highlights: [
      "La revue worktree peut lancer une passe Codex unique en lecture seule dans le checkout. Elle ne peut pas modifier de fichier et le résultat reste dans la boîte de dialogue.",
    ],
  },
  {
    version: "2.10.0",
    date: "2026-12-07",
    highlights: [
      "La boîte de dialogue worktree peut fusionner avec un commit `--no-ff` en plus du squash ; les conflits sont abandonnés avant le commit du projet.",
    ],
  },
  {
    version: "2.9.0",
    date: "2026-12-07",
    highlights: [
      "Les réglages détectent les exécutables Claude Code, Codex et OpenCode installés via un handshake de version uniquement ; aucun prompt ni outil n’est activé.",
      "Les métadonnées de worktree orphelines peuvent être oubliées explicitement ; l’action ne supprime aucun dossier et refuse si le checkout réapparaît.",
      "La branche de base du worktree peut être une référence distante comme origin/develop ; la vérification de fusion compare le nom de branche réel.",
    ],
  },
  {
    version: "2.8.0",
    date: "2026-12-07",
    highlights: [
      "Chaque projet peut choisir une branche de base locale pour les tâches isolées ; vide conserve la branche courante et une branche inconnue est refusée avant l'écriture de la session.",
      "Les sessions isolées sont marquées avec leur branche worktree dans la liste et le tiroir du téléphone, sans contrôles de fusion ou d'abandon.",
    ],
  },
  {
    version: "2.7.1",
    date: "2026-12-07",
    highlights: [
      "Les fichiers `.env` et `.env.local` copiés sont désormais ajoutés à la liste d’exclusion du worktree, donc le checkpoint et le squash merge ne peuvent plus les committer. L’E2E Electron réel vérifie qu’ils arrivent dans le checkout sans entrer dans le commit de fusion.",
    ],
  },
  {
    version: "2.7.0",
    date: "2026-12-07",
    highlights: [
      "Copie `.env` et `.env.local` dans le checkout d’une tâche isolée sur demande depuis la boîte de dialogue worktree. La liste fixe refuse les liens symboliques, limite les fichiers à 256 Ko et n’écrase aucun fichier existant.",
    ],
  },
  {
    version: "2.6.2",
    date: "2026-12-06",
    highlights: [
      "Les opérations status, diff, merge, discard et prepare du worktree atteignent désormais le handler RPC de l'hôte ; avant ce correctif, l'interface répondait method not found après la création du worktree.",
      "Un E2E Electron réel couvre le parcours worktree : créer une session isolée, afficher le diff, fusionner et vérifier que le checkout est supprimé.",
    ],
  },
  {
    version: "2.6.1",
    date: "2026-12-06",
    highlights: [
      "La préparation automatique des worktrees est désormais limitée à Node, Cargo et Go ; les installateurs Python restent sur le chemin manuel du checkout, afin que l'action en un clic n'exécute pas de code de build backend.",
      "Un projet ne peut pas activer le worktree isolé par défaut tant qu'une branche git n'est pas chargée ; un projet déjà activé peut toujours le désactiver.",
      "La boîte de dialogue de revue du worktree accepte maintenant un message de commit squash facultatif au lieu d'utiliser toujours la valeur par défaut de l'hôte.",
    ],
  },
  {
    version: "2.6.0",
    date: "2026-12-06",
    highlights: [
      "Les nouvelles tâches peuvent s'exécuter dans un worktree git isolé : consultez le diff, ouvrez le checkout, installez les dépendances, puis fusionnez en un seul commit squash ou abandonnez le worktree.",
      "Un projet peut utiliser des worktrees isolés par défaut pour ses nouvelles tâches ; les sessions isolées sont signalées dans la barre latérale et la carte au survol.",
      "Un nouveau checkout peut installer ses dépendances depuis une liste fixe de lockfiles, scripts de cycle de vie Node désactivés ; les types de projet non pris en charge restent manuels.",
    ],
  },
  {
    version: "2.5.1",
    date: "2026-12-05",
    highlights: [
      "Le bandeau de connexion a désormais de vraies marges intérieures : l’icône, le texte et le bouton d’action ne touchent plus les bords.",
      "La rangée de thèmes intégrés passe désormais à la ligne au lieu de masquer sa barre de défilement ; tous les thèmes restent visibles et cliquables, même dans une fenêtre étroite.",
      "Cinq nouvelles palettes intégrées — Sea Salt, Celadon, Graphite, Dusk et Indigo — portent la grille à douze entrées et remplissent le côté vide de la rangée.",
    ],
  },
  {
    version: "2.5.0",
    date: "2026-12-05",
    highlights: [
      "La bibliothèque de skills compte désormais chaque utilisation et peut archiver, verrouiller et épingler une skill sans déplacer ses fichiers. Le verrou bloque les modifications de contenu, l’archive la retire du catalogue actif et l’épinglage la garde en tête.",
      "Chaque modification d’une skill conserve le document précédent. Le nouveau retour d’un pas le restaure, et le menu des réglages regroupe ces actions.",
      "L’import de paquets de skills est plus sûr : la création, la modification, l’import et l’écriture des ressources du paquet refusent les identifiants intégrés ; les ressources JavaScript/TypeScript sont analysées avant acceptation pour détecter l’exécution locale, le chargement dynamique et `process.env`.",
      "Les écritures SQLite attendent désormais avec un budget borné ; les grands remplissages reprennent après un redémarrage là où ils se sont arrêtés, au lieu de recommencer.",
    ],
  },
  {
    version: "2.4.2",
    date: "2026-11-19",
    highlights: [
      "Une réponse qui commence à se répéter s'arrête désormais à la répétition. La partie qui n'était pas une boucle reste dans la transcription, et le tour se termine par une erreur réessayable au lieu de consommer tout le budget de sortie.",
      "Les aperçus de sortie Bash conservent maintenant le début et la fin d'un long résultat. Ils ne coupent que sur des frontières UTF-8 valides, et le marqueur indique combien d'octets ont été perdus dans une ligne tronquée ; un résultat d'assertion ou un marqueur d'erreur final n'est donc plus supprimé alors que l'avertissement affirme que rien n'a été omis.",
    ],
  },
  {
    version: "2.4.1",
    date: "2026-11-16",
    highlights: [
      "La page d'informations du téléphone n'affiche plus qu'une entrée de mise à jour. La ligne du bureau y était aussi rendue, alors qu'electron-updater n'existe pas là-bas : elle ne pouvait qu'annoncer que ce paquet n'installe pas de mises à jour.",
      "La mise à jour du téléphone se télécharge désormais avant l'appui : l'APK arrive dans le cache dès qu'une version plus récente est trouvée, et l'installation ne fait plus que remettre le fichier terminé à l'installateur du système.",
      "Un téléchargement échoué n'affiche plus l'erreur de transport. « download-failed:timeout » est devenu la phrase que la ligne avait déjà pour une page de versions injoignable.",
    ],
  },
  {
    version: "2.4.0",
    date: "2026-11-12",
    highlights: [
    "Deux canaux de plus : Yuanbao et Raft, dans les deux sens. Vingt-sept des trente-trois candidats fonctionnent désormais.",
    "Yuanbao parle protobuf sur un WebSocket : une connexion, une poignée de main signée, un accusé pour chaque trame, et sa boucle tourne dans l'hôte à côté de l'envoi, si bien que le protocole n'est écrit qu'une fois.",
    "Raft est celui qui interroge : l'hôte retire un lot borné de la boîte de réception, répond à ce qu'il trouve et valide le curseur du lot seulement après livraison. Ses envois sont les seuls hors du registre de livraison, le service ne publiant aucune route HTTP d'envoi.",
    "Correction d'une panne au démarrage qui pouvait emporter toute la fenêtre : Main calcule son propre répertoire au lieu de dépendre du shim par fragment du bundler, qu'un graphe de fragments modifié pouvait omettre en silence.",
    ],
  },
  {
    version: "2.3.1",
    date: "2026-11-10",
    highlights: [
      "Deux canaux de plus : BlueBubbles pour iMessage via un Mac, et SimpleX via le démon que tu fais tourner — en réception comme en envoi.",
      "BlueBubbles est le pont que les clients iMessage utilisent déjà : le serveur tourne sur un Mac connecté à Messages, et cet hôte en est le client. Une réponse est reconnue comme l'écho du pont et n'est jamais relue comme une commande.",
      "SimpleX est le premier canal qui ne parle que par WebSocket, dans les deux sens : le démon possède l'identité, donc aucune URL publique et aucun identifiant à stocker.",
      "Le chapitre messagerie de la spécification des réglages dit désormais ce qui est livré : 25 canaux, les schémas de signature du récepteur partagé et les envois conditionnels (les 48 heures de WeChat, le quota mensuel de QQ, la règle d'écrire d'abord de WhatsApp, l'heure renouvelable de Graph).",
    ],
  },
  {
    version: "2.3.0",
    date: "2026-11-10",
    highlights: [
      "Dix nouveaux canaux — Feishu, applications WeCom, LINE, SMS Twilio, Google Chat, Microsoft Teams, WhatsApp Cloud, comptes officiels WeChat, bots QQ et Microsoft Graph — en réception comme en envoi.",
      "Un récepteur de rappels partagé les porte tous : une plateforme ne fournit que sa vérification de signature et sa projection, donc la fenêtre de rejeu, la déduplication durable et la limite de corps sont écrites une fois au lieu de dix.",
      "L'abonnement Microsoft Graph se renouvelle seul — il vit une heure, il est donc prolongé aux quatre cinquièmes et recréé quand la plateforme le dit disparu.",
      "Chaque nom de la liste des plateformes dit maintenant ce qu'il fait vraiment : les canaux qui fonctionnent se configurent, les autres indiquent ce qui manque.",
    ],
  },
  {
    version: "2.2.9",
    date: "2026-11-08",
    highlights: [
      "Ouvrir une conversation sur le téléphone ne laisse plus la liste des conversations au-dessus ; la conversation recouvre la liste, comme le doit un niveau plus profond.",
      "La transcription du téléphone rend le markdown : titres, listes, code et citations s'affichent mis en forme au lieu de dièses et accents graves bruts.",
      "Chaque conversation peut être renommée ou supprimée depuis le téléphone ; les deux passent par session/rename et session/delete sur l'ordinateur, puis la liste est rechargée.",
    ],
  },
  {
    version: "2.2.8",
    date: "2026-11-08",
    highlights: [
      "Ouvrir une longue conversation sur le téléphone demande désormais les 200 derniers messages à l'ordinateur au lieu de tout l'historique, la couche HTTP transmettant enfin les paramètres de requête à l'opération.",
    ],
  },
  {
    version: "2.2.7",
    date: "2026-11-08",
    highlights: [
      "Les deux lignes d'appairage reviennent sur une seule : le champ et le jeton prennent la place restante, le bouton garde sa largeur en fin de ligne, et un jeton trop long finit en points de suspension au lieu d'une colonne de fragments.",
    ],
  },
  {
    version: "2.2.6",
    date: "2026-11-08",
    highlights: [
      "Une conversation peut être lancée depuis le téléphone : l'écran des conversations d'un ordinateur propose une action Nouvelle, qui crée la session là-bas avec les modèles par défaut de cet ordinateur.",
    ],
  },
  {
    version: "2.2.5",
    date: "2026-11-07",
    highlights: [
      "Les lignes d'appairage s'empilent : le champ du nom de l'appareil a sa propre bordure et se lit comme un champ, et les boutons se placent en fin de ligne au lieu d'y être comprimés.",
      "Le code d'appairage fait 132px : scannable depuis un téléphone posé à côté de l'écran, sans écraser les réglages voisins.",
    ],
  },
  {
    version: "2.2.4",
    date: "2026-11-07",
    highlights: [
      "Le téléphone se met à jour tout seul. Les réglages interrogent la page des versions et, si une version plus récente existe, téléchargent l'APK et ouvrent l'installeur du système.",
      "Les boutons de l'accès distant gardent leur libellé sur une ligne ; une colonne de contrôle étroite coupait le libellé entre les caractères.",
    ],
  },
  {
    version: "2.2.3",
    date: "2026-11-07",
    highlights: [
      "Un tour qui s'arrête pour demander quelque chose le demande aussi sur le téléphone : la carte montre les décisions que cet ordinateur accepte vraiment, et la réponse repart directement vers le tour en cours.",
      "Une réponse est visible pendant qu'elle s'écrit au lieu d'arriver d'un bloc à la fin, parce que le téléphone lit les éléments en direct de l'hôte et pas seulement l'historique stabilisé.",
      "La sortie d'un outil tient en une ligne discrète portant le nom de l'outil, et les messages système de l'hôte restent sur l'ordinateur au lieu d'apparaître comme du texte dans la conversation.",
    ],
  },
  {
    version: "2.2.2",
    date: "2026-11-07",
    highlights: [
      "La page distante du téléphone compte désormais trois écrans au lieu d'une longue colonne : les ordinateurs, les conversations d'un ordinateur, et une conversation. Retour remonte d'un niveau, il ne sort pas.",
      "L'appairage prend le lien que l'ordinateur copie : un collage porte l'adresse et le jeton, un code scanné apparie dans le même geste, et la saisie manuelle reste à un commutateur de là.",
      "Un ordinateur avec des milliers de conversations n'affiche plus toutes les lignes d'un coup : le téléphone montre le début, filtre pendant la frappe et s'allonge au défilement.",
    ],
  },
  {
    version: "2.2.1",
    date: "2026-11-06",
    highlights: [
      "L'accès distant survit au redémarrage de l'ordinateur. Un écouteur activé revient au lancement et réessaie pendant que le réseau se met en place, au lieu de laisser le téléphone appeler un port où personne ne répond.",
      "La page distante du téléphone a été refaite. Un ordinateur est une carte ; ouverte, elle liste ses conversations, et une conversation ouverte affiche l'historique et permet de continuer à y parler.",
      "Un ordinateur injoignable indique désormais quoi vérifier, au lieu d'afficher les numéros de port et les millisecondes de la couche socket.",
    ],
  },
  {
    version: "2.2.0",
    date: "2026-11-06",
    highlights: [
      "Le centre d'apparences est désormais une galerie : chaque thème s'affiche sur la surface qu'il peint vraiment, et un fond animé tourne derrière le sélecteur au lieu d'une image fixe. Modifier, importer et supprimer vivent sur la carte qu'ils concernent — un thème n'est plus un nom à retenir.",
      "Un projet de fond animé peut être une scène ou une page web, et devient directement l'arrière-plan d'un thème : depuis un dossier, depuis un ZIP, ou en le glissant sur la fenêtre. Les projets sans image d'aperçu en reçoivent une à l'import, pour que chaque carte montre la surface qu'elle peindra.",
      "Cinq fonds animés choisis accompagnent l'application, avec leurs auteurs crédités à côté.",
      "L'application mobile termine une longue réponse en arrière-plan au lieu de la perdre quand on change d'application, et une tâche planifiée s'ouvre maintenant à l'heure, plus quelques minutes plus tard.",
      "Le premier lancement sur Android s'explique en trois écrans : notifications, rester éveillé pendant qu'une tâche tourne, et heures de planification exactes. Chacun montre ce que le système autorise à cet instant, et tous peuvent être passés.",
      "L'apparence 千凝 (renard) a été retirée.",
    ],
  },
  {
    version: "2.1.0",
    date: "2026-10-27",
    highlights: [
      "Masquage sortant, désactivé par défaut. Lorsqu'il est actif, une requête qui porterait une clé d'API, une chaîne de connexion ou un numéro de pièce d'identité parvient au modèle avec un jeton typé, et un numéro de téléphone lui parvient sous la forme d'un autre numéro de même forme — le modèle n'a rien à quoi réagir, et la valeur réelle est rétablie avant la lecture de la réponse. Un masquage qui échoue fait échouer la requête plutôt que de l'envoyer en clair.",
      "La ligne sous l'interrupteur indique combien de valeurs sont stockées et permet de les effacer. L'effacement est immédiat, irréversible, et ne réécrit pas les messages qui affichent déjà une substitution.",
    ],
  },

  {
    version: "2.0.0",
    date: "2026-10-26",
    highlights: [
      "Trois nouvelles entrées dans la messagerie qui ne sont pas un adaptateur de plus. Signal relie un canal chiffré où la règle de qui peut parler appartient au produit, pas au transport. Un point de terminaison local accepte un jeton qui est toute l'identité, pour qu'une automatisation sans client de chat puisse ouvrir une session. Et un webhook entrant partagé donne à chaque plateforme prise en charge une adresse publique, `/webhooks/<platform>`, signée par horodatage et identifiant de livraison et répondue avant le début du tour, pour qu'une réponse lente ne perde pas de message.",
      "Visualisations en ligne : un agent peut laisser un artefact borné — HTML, SVG, JSON, CSV ou texte — dans la transcription, sous forme de carte. Désactivé par défaut, l'aperçu tourne dans un bac à sable sans scripts et sans accès à l'application. Un second interrupteur autorise les scripts de l'artefact — toujours une origine opaque, toujours sans réseau — et « Enregistrer comme visuel » conserve une réponse terminée sans demander au modèle de la réécrire.",
      "Les skills sont désormais livrées, pas seulement annoncées. Le catalogue est groupé, chaque description tient dans un budget de 120 caractères, et une correspondance lexicale prudente peut précharger au plus un corps avec le premier message. Un groupe dont tous les membres dépendent d'un modèle non configuré disparaît entièrement, et `pnpm skills:usage` lit les compteurs locaux de chargement qui font du prochain élagage une question de preuves.",
      "Un tour n'est interrompu que si l'interruption a été acceptée. Une annulation qui échouait, expirait ou était refusée clôturait le tour comme arrêté alors que le travail continuait ; la clôture suit désormais la réponse, et une requête en échec se termine avec son propre code d'erreur. Interrompre une session que la runtime ne connaît pas ne signale plus un succès pour n'avoir rien fait.",
      "La recherche web hébergée tourne de nouveau sur le noyau 1.4.0. pi-ai 1.4.0 a retiré l'outil serveur du fournisseur ; la runtime restaure les blocs de recherche, leur rejeu et la liaison d'adaptateur via des hooks publics au lieu de corriger l'adaptateur. La même mise à niveau corrige la rupture du flux Responses après son événement terminal et le repliement de la réflexion entre modèles à la restauration d'une session.",
      "Corrections plus petites. La question à la fermeture appartient à l'application et apparaît désormais aussi depuis la zone de notification. Un point de terminaison compatible OpenAI ne reçoit plus `reasoning_effort` qu'il n'a jamais déclaré prendre en charge.",
    ],
  },
  {
    version: "1.0.0",
    date: "2026-10-19",
    highlights: [
    "Neuf canaux de messagerie relient désormais l'application à de vrais services, et dans les deux sens : Telegram, Slack, Discord, Mattermost, Matrix, IRC, Home Assistant, ntfy et l'e-mail envoient la réponse d'un tour et reçoivent le message suivant, sur un transport que le produit parle réellement et non sur un webhook qui ne connaît que des résumés. Un identifiant secret ne fait jamais partie d'un enregistrement stocké : il est écrit dans le magasin de secrets de l'hôte sous sa propre référence, et désactiver un canal efface sa configuration tout en laissant le jeton là où il était. La page énumère les trente-trois plateformes que couvre le catalogue du produit ; les vingt-quatre que cette version ne sait pas encore faire tourner indiquent quelle sorte de travail leur manque — une connexion sortante permanente, un point de rappel public, un sondage ou un pont local, un transport qui n'est pas un canal de discussion, ou une validation par la plateforme —, car « non pris en charge » sans la raison n'est pas un fait dont on puisse faire quelque chose.",
    "Quatre-vingt-trois compétences sont intégrées à l'application, contre trois auparavant, et l'application les découvre dans le répertoire de ressources plutôt que dans une liste tenue à la main : une compétence installée est donc une compétence proposée. Elles couvrent le travail pour lequel le produit est réellement utilisé — des documents qu'on vous remet, l'image et le son, lire un système et trouver pourquoi il casse, et maintenir un produit que vous n'avez pas écrit — et chacune porte une note de provenance, vérifiée en CI, plutôt qu'un texte emprunté sans origine déclarée.",
    "Une session distante est désormais aussi complète qu'une session locale. Son terminal passe par le relais, son espace de travail est résolu sur l'hôte à qui appartiennent les fichiers, et la connexion revient d'elle-même après une coupure : les sessions et terminaux qui étaient regardés se réabonnent à partir du curseur que chaque flux détient, au lieu de rejouer un retard que le poste de travail n'a jamais eu. Les outils du poste de travail sont eux aussi relayés dans une session distante, avec un refus délibéré : un outil de plugin qui a besoin de l'espace de travail ou du système de fichiers est refusé parce que les deux machines n'en partagent aucun, et la raison parvient au client au lieu d'être avalée. Un outil qui échoue est un outil qui échoue, jamais un tour qui échoue.",
    "Qui peut agir sur une session est désormais un fait que l'hôte impose, et non un rôle qu'un appelant revendique. Les sessions portent un propriétaire, et une opération adressée à une session est admise une seule fois sur le chemin que tous les appelants partagent : elle passe si le principal détient le rôle owner ou s'il est ce propriétaire ; une session sans propriétaire enregistré s'atteint par le rôle owner, si bien que toute session existante se comporte exactement comme avant. Deux vraies failles ont été reproduites puis fermées au passage : les opérations de tour et d'approbation résolvaient leur session dans un index en mémoire qui inventait un état pour n'importe quel identifiant, et un rattachement de terminal était autorisé contre la session nommée par l'appelant et non contre celle à laquelle le terminal appartient. Le protocole distant n'a gagné aucune opération, aucun paramètre ni code d'erreur, et les deux résidus qui subsistent sont consignés comme acceptés plutôt que présentés comme fermés.",
    "Les réglages ne décrivent plus deux fois la même machine. Connexions et hôtes distants étaient deux couches d'une même chose — où l'agent peut travailler, et si notre runtime d'hôte y tourne —, ils forment donc une seule fiche par machine : un seul parcours d'ajout, une suppression qui dit ce qu'elle a retiré, et l'état de connexion en direct sur la même ligne. La synchronisation cloud a quitté la navigation sans être supprimée. La page de messagerie est son propre sujet et annonce trois choses qui échouent pour trois raisons différentes — activé, configuration encore incomplète, passerelle en marche —, chacune dérivée de l'état stocké au lieu d'être déduite des autres, ce qui empêche un canal de paraître sain parce que la boucle d'un voisin tourne par hasard.",
    ],
  },
  {
    version: "0.20.0",
    date: "2026-10-10",
    highlights: [
    "Une fiche de la médiathèque indique désormais quel fournisseur a produit une image, et plus seulement quel modèle. Plusieurs fournisseurs peuvent servir un même nom de modèle : une ligne qui ne disait que « gpt-image-1 » ne pouvait donc pas vous dire de quel abonnement venait l'image que vous regardiez, et la relancer revenait à deviner. Le fournisseur est consigné au moment où la requête est acceptée, c'est-à-dire au moment où il est réellement connu : une requête refusée ou échouée ne consigne aucun fournisseur, parce qu'aucun n'a été résolu à cet instant. Les anciennes lignes restent intactes et n'affichent que le modèle, exactement comme avant.",
    "Les lignes d'image commencent désormais par une petite copie de l'image au lieu de décoder le fichier en pleine taille. Écrire cette copie au moment où l'image arrive garde l'historique léger : la ligne charge une image de 64 pixels et non un fichier de plusieurs mégaoctets, et ouvrir la médiathèque ne signifie plus décoder chaque image en pleine taille. La copie est écrite par le même processus que l'image, se pose à côté d'elle dans la médiathèque, est supprimée avec elle et n'est que décorative : une ligne sans copie se rabat simplement sur l'image elle-même.",
    "Une ligne de clip affiche désormais une image, prise dans le clip lui-même. Un clip terminé n'en avait aucune, parce que rien ne déposait une image sur le disque — alors que l'application sait en décoder une pour le lire. L'image est maintenant capturée à la fin du rendu et conservée à côté du clip dans la médiathèque ; parcourir l'historique vous dit donc lequel est lequel sans en ouvrir aucun. Un clip sans image garde la ligne sobre qu'il a toujours eue : pas d'image cassée, pas de remplacement.",
    ],
  },
  {
    version: "0.19.0",
    date: "2026-10-09",
    highlights: [
    "Un prompt de conversation peut être enregistré une fois et réutilisé partout. Retaper la même persona à chaque nouvelle conversation était la friction, aussi l'éditeur de prompts porte désormais une étagère de prompts enregistrés : nommer le texte en cours d'édition, puis en choisir un dans l'étagère pour remplir l'éditeur, dans la conversation en cours ou dans une nouvelle. L'étagère n'est délibérément pas un second périmètre de persona : elle conserve le texte source dans le magasin clé-valeur que l'hôte possède déjà, en appliquer un ne remplit que le brouillon du dialogue, que l'on enregistre ensuite comme prompt de cette conversation, et rien n'est jamais appliqué tout seul à une conversation.",
    "Une installation neuve suit le thème du système au lieu de s'ouvrir en sombre sur un bureau clair. Sans préférence enregistrée, l'interface suivait déjà le système d'exploitation, mais l'objet de réglages par défaut de l'hôte lui transmettait « dark », si bien que le repli ne s'exécutait jamais et que le sombre était ce qu'une installation neuve respectait. La valeur par défaut demande désormais « system », et la première image lit la préférence du système au lieu de fixer le sombre, de sorte qu'un bureau clair n'affiche plus de flash sombre avant que quoi que ce soit ait été enregistré. Le sombre reste la palette autour de laquelle l'interface est conçue ; une installation qui a déjà enregistré un thème reste intacte, ce qui est précisément le sens d'une valeur par défaut.",
    "La médiathèque peut être gérée, et un rendu qui échoue en dit désormais la raison. Chaque ligne de l'historique porte sa propre commande de suppression, l'en-tête de liste porte vider et ouvrir le dossier, ainsi que le nombre d'entrées conservées face à la limite, et chaque suppression est confirmée deux fois et aboutit dans la corbeille du système d'exploitation plutôt que de supprimer ce qui a été payé. Une exécution échouée ou annulée conserve son code d'erreur et se lit comme une phrase au lieu d'une ligne vide, les lignes d'image commencent par une vignette de 32 px de leur premier résultat réussi, et aucune ligne ne pointe plus un aperçu vers un fichier qui n'a jamais été écrit.",
    "Le brouillon de composition survit à un changement de page et à un redémarrage. Le prompt et les paramètres sont le travail de l'utilisateur, et décrire la même scène une seconde fois parce qu'un changement de page l'a abandonnée était une perte que l'application avait choisi d'accepter : l'état vit désormais dans le stockage local, aux côtés des autres états purement d'interface, un enregistrement bloqué ou corrompu se lit comme aucun brouillon au lieu d'empêcher la page de s'ouvrir, et les deux capacités gardent des brouillons séparés, si bien que changer d'onglet ne fait jamais passer le prompt d'un côté vers l'autre.",
    "Une vidéo terminée se lit dans la page où elle a été créée. L'interface ne peut pas lire un chemin de fichier, aussi la médiathèque lui est servie par un schéma de ressources confiné : seul un chemin relatif à la racine de la bibliothèque franchit la frontière, chaque requête est résolue segment par segment en refusant `.` et `..` avant l'assemblage, le chemin réel est vérifié de nouveau après l'avoir trouvé afin qu'un lien placé dans la bibliothèque ne puisse pas pointer de nouveau vers l'extérieur, et les plages d'octets sont servies pour que le déplacement fonctionne. Les ressources de skin et de plugin gardent leurs propres schémas.",
    ],
  },
  {
    version: "0.18.1",
    date: "2026-10-08",
    highlights: [
    "La page de l'atelier multimédia a été scindée entre la page elle-même et les sous-vues qu'elle compose, afin de rester dans le budget de modules du dépôt. Son apparence et son comportement ne changent pas.",
    "Les spécifications de génération vidéo et de l'atelier multimédia disposent désormais de leur version chinoise et figurent dans l'index des spécifications ; le contrôle de documentation repasse au vert.",
    "Il s'agit d'un correctif au-dessus de 0.18.0, livré avec un contrôle de documentation en échec et une page hors budget. Les installeurs sont produits à partir de cette version.",
    ],
  },
  {
    version: "0.18.0",
    date: "2026-10-08",
    highlights: [
      "L'atelier média génère images et vidéos depuis une seule page, sans ouvrir de conversation : choisissez le modèle, demandez jusqu'à quatre rendus, lancez.",
      "La résolution propose un choix intelligent qui n'envoie aucune taille : le fournisseur ne peut donc pas facturer un palier supérieur à celui choisi. Le format et la résolution sont indépendants, chacun pouvant revenir au défaut du fournisseur.",
      "Chaque rendu terminé est enregistré dans la médiathèque de l'application : l'historique survit à un redémarrage et le fichier vous appartient — prévisualisez-le, Enregistrer sous…, ou affichez-le dans le dossier.",
      "Un serveur local compatible OpenAI est signalé comme local, et ses modèles sont proposés en image comme en vidéo. La vidéo accepte une première et une dernière image, jusqu'à quatre clips, 15 secondes et des résolutions jusqu'à la 4K.",
    ],
  },
      {
        version: "0.17.3",
        date: "2026-10-07",
        highlights: [
          "Chaque commande que la zone de saisie peut invoquer est étiquetée, et plus seulement les compétences. En tapant `/compact`, une commande de greffon ou une commande d'extension, le brouillon restait du texte ordinaire et le fil un chip sans étiquette : une commande que l'agent exécuterait vraiment ressemblait donc à une phrase écrite par vous. Le jeton du brouillon, le chip du fil et la ligne du menu `/` portent désormais les mêmes trois parties — un badge de type localisé, le titre de la commande et le `/name` exact — et chaque type a sa propre teinte, si bien qu'une commande de l'application, une commande de greffon, une commande d'extension, une compétence et un modèle se distinguent au premier coup d'œil. Une seule table d'étiquettes alimente les trois surfaces, donc la même commande ne peut pas être étiquetée de deux façons.",
          "Les compétences intégrées portent notre propre nom : `pi-desktop/imagegen` et `pi-desktop/plugin-development` deviennent `qianning/imagegen` et `qianning/plugin-development`. L'id d'une compétence est aussi son nom de commande et il est enregistré dans les tours déjà envoyés : les deux continuent donc de se résoudre — le catalogue ne liste que l'actuel, un ancien id reste un alias de recherche, et un tour envoyé avant le renommage reste correctement étiqueté.",
          "Les commandes maison sont nommées dans la langue de l'interface plutôt qu'avec les chaînes anglaises de l'hôte : `/new`, `/compact`, `/agent-mode`, `/plan-mode` et `/goal-mode` affichent un titre localisé, et leur catégorie se lit comme le `Session` localisé. Un titre qui ne fait que répéter le nom de la commande n'est imprimé qu'une fois, et le corps déplié d'un modèle, dont le texte est du contenu de prompt et non un nom de commande, garde son chip ordinaire avec retour à la ligne.",
        ],
      },
      {
        version: "0.17.2",
        date: "2026-10-07",
        highlights: [
          "Une compétence invoquée au milieu d'une phrase reste une compétence. `继续/qn-novel-write` — sans espace avant la barre oblique — ressemblait à du texte ordinaire, le menu de commandes ne s'ouvrait pas et le tour partait comme de la prose, parce que le menu, le brouillon et l'analyse à l'envoi décidaient chacun de ce qui compte comme commande. Une seule règle répond désormais à cette question partout : une barre oblique n'importe où dans le brouillon est une commande, la ponctuation chinoise et pleine largeur termine le mot précédent, une URL (`https://…`), un chemin de lecteur Windows et un `@path` restent du texte ordinaire, et un nom de compétence plus long l'emporte toujours sur un préfixe plus court. Une compétence invoquée est dessinée dans le brouillon comme son propre jeton — badge localisé, titre de la compétence, le `/nom` exact — et étiquetée de la même façon dans le fil une fois le tour envoyé.",
          "Quitter l'application, et la question posée à la fermeture d'une fenêtre, n'ouvrent plus une boîte de dialogue native qui ne ressemble en rien au produit. Les deux questions sont désormais posées à la fenêtre active et dessinées avec la surface de dialogue du produit — carte arrondie, bouton de confirmation à la couleur de la marque, annuler par défaut — et la boîte native reste le repli dès qu'aucune fenêtre visible ne peut répondre : aucune fenêtre, contenu détruit, sonde automatisée, fenêtre masquée ou réduite, envoi en échec, ou vingt secondes de silence ; la carte intégrée est alors retirée pour qu'une question déjà prise en charge ne puisse pas être validée par un clic vide. Seule la fenêtre principale peut résoudre une requête, si bien qu'une réponse périmée ne peut pas quitter l'application.",
          "Une session qui n'a délégué qu'une partie d'une tâche sérielle ne se met plus en attente. L'attente était déjà non bloquante, mais l'agent se comportait comme si elle ne l'était pas : il s'arrêtait jusqu'au rapport du délégué, si bien qu'un sous-agent long paraissait une session bloquée. Les règles de délégation exigent maintenant qu'il continue de faire avancer le reste de la demande, qu'il n'attende que là où son étape suivante dépend vraiment de ce rapport, et qu'il consulte un sous-agent via la liste des tâches au lieu de l'attendre.",
        ],
      },
      {
        version: "0.17.1",
        date: "2026-10-06",
        highlights: [
          "Sous Windows, une exécution de développement s'identifie désormais par son propre identifiant d'application et non par celui de l'application installée : une copie des sources ne peut plus s'emparer du bouton et de l'icône de `QianNing Agent` dans la barre des tâches.",
          "Version de maintenance : le lanceur de tests de l'espace de travail exécute les suites de tous les paquets et signale toutes les erreurs au lieu de s'arrêter à la première, et les suites de cycle de vie des processus et de points de contrôle en streaming attendent l'état réel plutôt qu'un budget de temps fixe — une machine chargée ne signale donc plus des échecs qui n'existent pas.",
        ],
      },
      {
        version: "0.17.0",
        date: "2026-10-06",
        highlights: [
          "Le produit s'appelle `QianNing Agent` dans toutes les langues et toutes les régions. `千凝` désigne la développeuse — la personne, dont le pseudonyme est `QianNing` — et nomme aussi deux fonctions qui gardent le leur : le compagnon de bureau `千凝狐` / `QianNing Fox` et le thème par défaut `千凝主题`.",
          "L'invite intégrée présente désormais l'agent comme un agent général qui s'exécute sur votre propre ordinateur — lire et écrire des fichiers, exécuter des commandes, récupérer des pages, travailler sur des documents et des données — au lieu d'un agent de programmation, et jamais comme un élément qui vit dans une autre application.",
          "Une nouvelle section `## Scope` ouvre l'invite intégrée pour que l'agent cesse de restreindre son périmètre à la programmation, et `## Following the codebase` ne s'applique plus que lorsque le travail concerne réellement une base de code.",
          "`## Verification` exige la chose réelle — l'exécuter, ouvrir ce que vous avez écrit, relire le résultat — au lieu de considérer une compilation ou un test comme la seule preuve acceptable.",
          "Les README et la documentation chinoise nomment le produit `QianNing Agent` de façon cohérente, et la liste des sections de l'invite intégrée est passée de six à sept.",
        ],
      },
      {
        version: "0.16.4",
        date: "2026-10-05",
        highlights: [
          "L'invite système intégré est désormais organisé en six sections nommées — accord de travail, ton et format, suivre la base de code, usage des outils, sécurité et vérification — au lieu d'un bloc de règles à plat : les réponses commencent par le résultat, les références au code s'écrivent `path/to/file.ts:42` et sont cliquables, et l'agent doit vérifier avec une vraie commande plutôt que de déduire le succès d'un diff.",
          "Chaque session porte l'identité du produit, qu'elle utilise la persona intégrée ou une persona personnalisée : en chinois, l'agent écrit 千凝 et ne translittère jamais le nom latin, tandis que le code, les identifiants, les commentaires et les messages de commit restent en anglais.",
          "Les outils de capacité de l'hôte atteignent désormais le modèle : `Computer` et `Connection` sont reflétés depuis le catalogue de l'hôte avant chaque invite, si bien que l'interrupteur des Réglages s'applique au message suivant au lieu de la session suivante ; en modes Plan et Goal, ils restent en lecture seule.",
          "La carte Connexions des Réglages gagne une ligne de cibles qui saute directement à la page Connexions, et l'interrupteur d'accès de l'agent porte désormais le nom de ce qu'il contrôle réellement.",
          "Le parcours de la racine du projet refonctionne sous Windows : le test de confinement codait en dur un séparateur `/` et refusait donc chaque sous-répertoire ; il suit maintenant le séparateur et les règles de casse de la plateforme.",
        ],
      },
      {
        version: "0.16.3",
        date: "2026-10-05",
        highlights: [
          "Les destinations SSH enregistrées ont enfin un vrai éditeur : la page défile à nouveau, la boîte de dialogue est opaque, et les trois modes d'accès — la configuration ssh du système, un fichier d'identité ou un mot de passe enregistré — sont proposés côte à côte.",
          "Un fichier d'identité se choisit par une boîte de dialogue native et l'éditeur n'en montre que le nom : le chemin complet n'apparaît jamais à l'écran, et une valeur contenant du matériel de clé est refusée avant d'être enregistrée.",
          "Les valeurs par défaut de la connexion sont préremplies avec les limites de l'hôte (délai de 60 000 ms, 256 Kio de sortie, 64 Kio de flux), et un champ vidé retombe sur la valeur par défaut au lieu de faire échouer l'enregistrement.",
          "La délégation montre son visage : la ligne Task fait défiler le temps écoulé et nomme le modèle sur lequel elle tourne, et une bande au-dessus du compositeur liste chaque sous-agent encore en activité — cliquer sur une ligne saute vers sa carte.",
          "Quand le tour de l'agent principal se termine pendant que des sous-agents travaillent encore, leurs rapports aboutis sont livrés automatiquement et l'agent reprend (resume-after-idle).",
        ],
      },
  {
    version: "0.16.2",
    date: "2026-10-05",
    highlights: [
      "Destinations SSH enregistrées : pointez l'app vers un hôte, consultez sa clé d'hôte avant que quoi que ce soit ne lui soit envoyé, et laissez l'agent y exécuter des commandes — l'agent ne peut jamais créer ni élargir une connexion, et chaque commande qu'il exécute est consignée dans une piste d'audit.",
      "Le contrôle du bureau arrive désactivé : la lecture de l'écran et le déplacement du pointeur restent indisponibles tant que vous ne les activez pas dans les Paramètres, et chacun signale son propre code d'erreur lorsque la plateforme le refuse.",
      "La vue d'utilisation lit vos dépenses par projet, par période calendaire et selon ce qui est attendu ensuite, et le budget d'un mois peut désormais être plafonné depuis le même tableau de bord.",
      "Les outils installés via MCP demandent désormais une approbation avant de s'exécuter, comme le font déjà les outils shell et de fichiers.",
      "Dans l'historique du chat, une réponse diffusée en flux ne décale plus la mise en page pendant son rendu, une invite renvoyée ou modifiée se réconcilie avec celle déjà à l'écran au lieu d'apparaître deux fois, et les copies d'une session se regroupent sur une seule entrée.",
    ],
  },
  {
    version: "0.15.18",
    date: "2026-10-04",
    highlights: [
      "Les menus et sélecteurs qui s'ouvrent depuis un bouton grandissent désormais depuis ce bouton : les menus de réglages, ceux des projets et des extensions, ainsi que les sélecteurs de modèle et de raisonnement du champ de saisie s'agrandissent depuis le coin le plus proche du contrôle qui les a ouverts, où qu'il soit à l'écran.",
      "Un appui tactile ne laisse plus un surlignage de survol accroché, et les contrôles compacts s'enfoncent légèrement à l'appui puis reviennent en douceur au relâchement.",
      "Si votre système demande des animations réduites, l'application le respecte désormais partout : les dernières animations en boucle — l'halo de la mascotte, le point et l'indicateur d'enregistrement vocal, un clignotement d'avertissement, les anneaux de rechargement et un interrupteur occupé — s'arrêtent au lieu de se redessiner à chaque image.",
      "Une étape de la liste de premier démarrage pose maintenant sa coche avec un petit halo, et une liste terminée s'efface au lieu de disparaître.",
      "En thème sombre, la pastille de mode du champ de saisie ne paraît plus d'un cran plus sombre que le bouton d'icône à côté.",
    ],
  },
  {
    version: "0.15.17",
    date: "2026-10-04",
    highlights: [
      "En thème clair, le bouton d'envoi désactivé se voit désormais comme désactivé — il était auparavant identique au bouton actif, impossible donc de savoir si un message pouvait être envoyé.",
      "La zone de saisie se relève et approfondit son ombre pendant que vous y écrivez, en thème clair comme en thème sombre ; cet état de focus n'atteignait jamais l'écran.",
      "La pastille de mode et les icônes de la barre d'outils de la saisie s'éclaircissent au survol, dans les deux thèmes, au lieu de conserver leur encre au repos.",
      "Les graphiques d'usage donnent à chaque série sa propre couleur et à la légende le total et la part de chacune, si bien qu'entrée, sortie et cache se distinguent d'un coup d'œil et non par l'épaisseur du trait.",
    ],
  },
  {
    version: "0.15.16",
    date: "2026-10-03",
    highlights: [
      "La vue Aujourd'hui de la page d'utilisation affiche la journée heure par heure au lieu d'un point unique : une courbe sur vos heures actives, des valeurs d'axe, le marquage du pic et une lecture qui suit le pointeur, avec les chiffres exacts de chaque période.",
      "Quand une période n'a qu'un seul segment à dessiner, sa composition s'affiche au lieu d'un cadre vide avec un point : entrée, sortie, écriture et lecture de cache, chacune avec son nombre et sa part.",
      "Une réponse qui s'arrête parce que la limite de sortie du modèle a été remplie par le raisonnement l'indique désormais et nomme cette limite, au lieu de suggérer une nouvelle tentative qui ne peut rien changer.",
    ],
  },

  {
    version: "0.15.15",
    date: "2026-10-03",
    highlights: [
      "Les builds macOS peuvent à nouveau rechercher des mises à jour : la publication inclut désormais l'unique `latest-mac.yml` que electron-updater demande sur chaque Mac et que les versions précédentes omettaient.",
      "Un Mac resté en 0.15.14 doit installer cette version à la main une fois ; ensuite les mises à jour arrivent dans l'application, comme c'est déjà le cas sous Windows et Linux.",
      "La mention des mises à jour dans les Réglages n'apparaît plus que dans les versions de développement et précise qu'il n'y a rien à vérifier, au lieu de laisser croire que l'application publiée les a désactivées.",
    ],
  },

  {
    "version": "0.15.14",
    "date": "2026-10-03",
    "highlights": [
      "Dans les installations avec installateur, la mise à jour logicielle refonctionne : l'application consulte en arrière-plan les GitHub Releases de ce dépôt, télécharge la version suivante et l'installe au redémarrage.",
      "Les copies portables, ZIP et deb se contentent toujours de prévenir et d'ouvrir la page de version ; la méthode de mise à jour dans les Réglages choisit entre télécharger-installer et vérifier seulement.",
    ],
  },

  {
    "version": "0.15.13",
    "date": "2026-10-03",
    "highlights": [
      "« Tester la connexion » sonde désormais la même route qu'un tour réel : un fournisseur dont la liste de modèles se charge mais dont les requêtes de chat sont refusées ne passe plus au vert.",
      "Quand un CDN ou un WAF devant le fournisseur répond avec sa propre page de blocage, un blocage de périphérie est signalé au lieu d'accuser votre clé d'API.",
    ],
  },

  {
    "version": "0.15.12",
    "date": "2026-10-02",
    "highlights": [
      "Un tour échoué ou arrêté conserve le texte, le raisonnement et les étapes d'outil déjà diffusés au lieu de se replier et de paraître vide, et son en-tête indique une interruption.",
      "L'état de nouvelle tentative affiche l'attente restante pendant le délai, puis signale la tentative en cours au lieu de rester sur « dans 0 s ».",
    ],
  },

  {
    "version": "0.15.11",
    "date": "2026-10-02",
    "highlights": [
      "Les liens dans vos propres messages peuvent désormais être sélectionnés et copiés.",
      "La fenêtre peut être réduite à 800×560 et reste toujours limitée à la taille de votre écran, même à forte mise à l'échelle de l'affichage.",
      "Les chemins de fichiers dans l'historique de conversation sont désormais résolus en entier, et une cible Read/Write/Edit manquante renvoie une erreur claire « fichier introuvable ».",
    ],
  },

  {
    "version": "0.15.10",
    "date": "2026-09-28",
    "highlights": [
      "Les plugins de la marketplace s’affichent désormais dans un ordre aléatoire plutôt que par ordre alphabétique.",
      "La sélection de modèle du champ de saisie est désormais un navigateur à deux volets avec favoris, récents, filtres de capacités et recherche multi-fournisseurs.",
      "Enregistrez n'importe quel brouillon comme prompt rapide, réinsérez-le en un clic depuis le haut du champ de saisie, et exportez ou importez votre bibliothèque de prompts pour la partager.",
      "Résumez une longue conversation et démarrez-en un nouveau chat — le résumé est pré-rempli dans le nouveau champ de saisie pour relecture, et le résumé d'une conversation de projet reste dans ce projet.",
    ],
  },

  {
    "version": "0.15.9",
    "date": "2026-09-27",
    "highlights": [
      "Supprime les anciens fichiers d'aide au premier démarrage des paquets macOS DMG et ZIP.",
    ],
  },

  {
    "version": "0.15.6",
    "date": "2026-09-23",
    "highlights": [
      "Activez la recherche native dans vos services DeepSeek, xAI et OpenAI existants sans modifier leurs paramètres de connexion.",
      "Prend en charge GPT-6 Astra, Sol et Luna dans les catalogues de modèles OpenAI et ChatGPT/Codex.",
    ],
  },

  {
    "version": "0.15.5",
    "date": "2026-09-23",
    "highlights": [
      "Prend en charge GPT-6 Astra, Sol et Luna dans les catalogues de modèles OpenAI et ChatGPT/Codex.",
    ],
  },

  {
    "version": "0.15.2",
    "date": "2026-09-21",
    "highlights": [
      "Générez et modifiez des images dans le chat, choisissez un modèle et créez des lots avec la compétence intégrée imagegen.",
      "L'activité des outils suit la largeur de la conversation et contient proprement les libellés longs.",
      "Les pièces jointes collées sont conservées même si le collage se termine après un changement de session.",
      "Le modèle par défaut sélectionné est conservé lors de la modification des fournisseurs, avec un repli sûr s'il est supprimé.",
      "Les sections imbriquées de réflexion et d'activité des outils sont plus faciles à lire, parcourir et restaurer.",
      "Améliore les mises en page du Composer, les contrôles de raisonnement et la cohérence des thèmes de l'espace de travail.",
      "Ajoute un interrupteur optionnel dans Réglages pour réessayer les erreurs réseau et temporaires jusqu’à réussite.",
    ],
  },

  {
    "version": "0.15.1",
    "date": "2026-09-19",
    "highlights": [
      "Appariez et gérez des hôtes distants en SSH depuis les Réglages, avec mot de passe, installation et reconnexion au lancement.",
      "Configurez l'amélioration de prompt (gabarit, modèle et raisonnement) depuis la carte Réglages IA.",
      "Réordonnez les modèles sélectionnés par glisser-déposer, et ajoutez un niveau « omettre la réflexion » sans surcharge fournisseur.",
      "Redimensionnez ou réduisez la barre latérale, et rétablissez la largeur par défaut d'une barre ou d'un panneau d'un double-clic.",
      "Gérez les projets dans une archive groupée avec inspecteur, et importez chaque type depuis son propre établi.",
      "Analysez et importez en lot les skills et serveurs MCP d'autres outils d'agent.",
      "L'extra de la barre de menus macOS reste sur un status item natif, avec des raccourcis de session limités dans le plateau.",
      "Les builds macOS officiels sont signés, notariés, et gèrent les mises à jour in-app.",
      "La DMG macOS signée s'installe en deux icônes ; la note d'ouverture non signée reste uniquement dans le ZIP.",
      "Review ne s'ouvre que sur action explicite, et l'ouverture d'une session atterrit sur le dernier tour.",
      "Une file d'envoi bloquée se rétablit, et les origines de steering falsifiées sont ignorées.",
    ],
  },

  {
    "version": "0.15.0",
    "date": "2026-09-17",
    "highlights": [
      "Réordonnez, modifiez, verrouillez et promouvez les prompts en file pour qu'un message plus tardif parte ensuite.",
      "Clonez un dépôt git depuis la boîte de dialogue de création de projet.",
      "Faites glisser la largeur du contenu de conversation dans la colonne de chat.",
      "Les échecs d'installation du marché des skills affichent un nouvel essai au lieu d'un bouton mort.",
      "Les fournisseurs déclarés par un plugin apparaissent comme des lignes natives, avec clés API et agents personnalisés de confiance.",
      "Les plugins peuvent demander des connexions temps réel, des raccourcis globaux, des permissions de capacité, et un canal officiel avec sauvegardes.",
      "Les plugins peuvent enregistrer des variables de thème, des ressources de thème et un widget flottant transparent.",
      "Supprime un projet avec les sessions qui lui appartiennent, après une seconde confirmation.",
      "Les sous-agents disposent d'une liste ordonnée de modèles de repli ; un sous-agent terminé reprend depuis la même carte Task ; les builtins se basculent dans les Réglages.",
      "Les références de fichiers des lignes d'outils ouvrent la vue ; déplier conserve la lecture ; le survol Plan est une plaque opaque.",
    ],
  },

  {
    "version": "0.14.9",
    "date": "2026-09-17",
    "highlights": [
      "Réordonnez, modifiez, verrouillez et promouvez les prompts en file pour qu'un message plus tardif parte ensuite.",
      "Clonez un dépôt git depuis la boîte de dialogue de création de projet.",
      "Faites glisser la largeur du contenu de conversation dans la colonne de chat.",
      "Les échecs d'installation du marché des skills affichent un nouvel essai au lieu d'un bouton mort.",
      "Les fournisseurs déclarés par un plugin apparaissent comme des lignes natives, avec clés API et agents personnalisés de confiance.",
      "Les plugins peuvent demander des connexions temps réel, des raccourcis globaux, des permissions de capacité, et un canal officiel avec sauvegardes.",
      "Les plugins peuvent enregistrer des variables de thème, des ressources de thème et un widget flottant transparent.",
      "Supprime un projet avec les sessions qui lui appartiennent, après une seconde confirmation.",
      "Les sous-agents disposent d'une liste ordonnée de modèles de repli ; les builtins livrés se basculent dans les Réglages.",
      "Les références de fichiers des lignes d'outils ouvrent la vue ; déplier conserve la lecture ; le survol Plan est une plaque opaque.",
    ],
  },


  {
    "version": "0.14.8",
    "date": "2026-09-14",
    "highlights": [
      "Parcourez et installez des serveurs MCP depuis le registre officiel et des sources configurées par l'utilisateur dans le marché MCP.",
      "Parcourez et installez des skills depuis des catalogues sélectionnés et GitHub dans le marché des Skills, avec HTTPS public et limites de taille.",
      "Livre la vue fichiers comme plugin File Manager intégré, et laisse un plugin fourni conserver une mise à jour du marketplace.",
      "Ajoute un mode aperçu du panneau de travail, relève le plancher de la colonne de chat à 450px et priorise MainChat dans la disposition à trois colonnes.",
      "Découvre des sessions indépendantes, envoie des messages de collaboration appartenant à l'hôte et ouvre les liens de collaboration.",
      "Les sous-agents peuvent hériter des outils du parent, les builtins fournis apparaissent dans Réglages, un builtin UI-designer est ajouté, et l'état de création est distinct.",
      "Oriente un tour en cours avec Alt+Entrée et développe les fichiers texte collés dans le compositeur pour les modifier.",
      "Refonte de la création de projet : espaces de travail multi-dossiers, mémoire du projet et éditeur visuel de mémoire.",
      "Installe les dépendances et skills déclarées des paquets pi importés derrière une frontière de sécurité de l'hôte.",
      "Ajoute des pastilles prédéfinies pour la fenêtre de contexte et la sortie maximale, affiche les plages de lignes Read sur les pastilles d'outils et conserve le contexte récupérable après une compaction échouée.",
    ],
  },
  {
    "version": "0.14.6",
    "date": "2026-09-10",
    "highlights": [
      "Avertit lorsque cette version est plus ancienne que vos données locales ou que la version Intel tourne sur Apple Silicon, au lieu d'échouer en silence.",
      "Ajoute un plan de contrôle MCP local du bureau ; les plugins vérifiés ne pilotent le bureau qu'après un consentement natif.",
      "Ajoute des modèles prédéfinis de sous-agents, un sélecteur de modèles limité au fournisseur et le niveau de réflexion effectif sur les cartes de délégation.",
      "Attribue des alias aux modèles configurés, copie les identifiants de modèle et privilégie l'API propre au modèle sur le style du fournisseur.",
      "Remplace la correspondance textuelle d'Edit par des opérations ancrées aux lignes, avec des conseils de récupération propres à chaque erreur.",
      "Réessaie les fournisseurs jusqu'à dix fois avec un compte à rebours visible et reprend les tours autonomes de simple progression.",
      "Refonte de l'installateur macOS, ajout d'un exe portable Windows et d'un paquet RPM Linux, et retour des icônes de barre et de dock GNOME.",
      "Copie les identifiants de conversation et ouvre les dossiers de session depuis la barre latérale, avec des infobulles localisées sur les actions à icône seule.",
      "Affiche l'état du processus en direct et les intervalles calmes sur la ligne d'activité, et ajoute un bouton fixe de bascule du panneau de travail.",
      "Applique les règles d'exclusion de l'espace de travail, résout les liens symboliques orphelins et revérifie la sortie réseau des plugins à chaque redirection.",
      "Respecte les règles de contournement de proxy, conserve les glyphes à usage privé collés et charge les aperçus de fichiers sans bloquer l'éditeur.",
    ],
  },
  {
    "version": "0.14.5",
    "date": "2026-09-09",
    "highlights": [
      "Identifiez chaque DMG et ZIP macOS avec son architecture native arm64 ou x64."
    ]
  },
  {
    "version": "0.14.4",
    "date": "2026-09-09",
    "highlights": [
      "Ajoutez aux plugins des lectures par plage limitées pour les gros fichiers et des autorisations de fichiers liées à de vrais gestes de glisser-déposer.",
      "Rendez explicites l’activation de la signature et de la notarisation macOS et ajoutez des indications pour ouvrir les versions non signées de confiance."
    ]
  },
  {
    "version": "0.14.3",
    "date": "2026-09-09",
    "highlights": [
      "Identifiez clairement les téléchargements macOS Intel afin que l’architecture de l’installeur soit évidente."
    ]
  },
  {
    "version": "0.14.2",
    "date": "2026-09-08",
    "highlights": [
      "Ajoutez un inspecteur de consommation du contexte qui suit le modèle sélectionné et affiche des indications de compression.",
      "Améliorez la configuration des fournisseurs et des modèles avec une sélection recherchable, des actions groupées et des erreurs de récupération plus claires.",
      "Résumez automatiquement les titres de session et permettez d’utiliser des noms de projet persistants.",
      "Améliorez le panneau latéral des sous-agents avec l’état en direct, des bulles de tâches compactes, l’identité du modèle et la navigation vers la sortie la plus récente.",
      "Envoyez des notifications natives pour les demandes et validations interactives, sans placer les complétions ordinaires dans la boîte de réception.",
      "Ajoutez la localisation coréenne de l’interface et améliorez les réglages localisés, l’historique du presse-papiers et les liens sécurisés.",
    ]
  },
  {
    "version": "0.14.1",
    "date": "2026-09-08",
    "highlights": [
      "Faites hériter les sous-agents du modèle parent lorsqu’aucun modèle de délégation n’est configuré.",
      "Évitez que les identifiants du modèle parent répétés soient refusés à tort comme modèles de délégation indisponibles.",
    ]
  },
  {
    "version": "0.14.0",
    "date": "2026-09-08",
    "highlights": [
      "Configurez des proxys HTTP sortants par fournisseur, avec validation et gestion claire des identifiants SOCKS4 non pris en charge.",
      "Importez des profils de fournisseurs et des configurations de modèles depuis CC Switch et les stockages locaux des agents.",
      "Ajoutez des en-têtes personnalisés et des paramètres User-Agent par fournisseur, ainsi qu’un préréglage MiniMax et des erreurs de récupération de modèles plus claires.",
      "Joignez des fichiers depuis le sélecteur unifié, avec des copies dans le dossier temporaire de session et la prise en charge des images intégrées.",
      "Ajoutez les interfaces chinois traditionnel, allemand, espagnol et français, ainsi que des réglages d’apparence et de fournisseurs accessibles par recherche.",
      "Ajustez uniformément les tailles de lecture, la typographie et les icônes, et affichez le modèle du sous-agent sélectionné dans les cartes de délégation.",
    ]
  },
  {
    "version": "0.13.11",
    "date": "2026-09-07",
    "highlights": [
      "Laissez les plugins répertorier les modèles, lire le contexte de la session en cours et demander des achèvements appartenant à l'hôte sans recevoir d'informations d'identification."
    ]
  },
  {
    "version": "0.13.10",
    "date": "2026-09-07",
    "highlights": [
      "Confirmez avant de quitter (Cmd+Q, barre d'état ou menu) pour éviter toute perte accidentelle de données."
    ]
  },
  {
    "version": "0.13.9",
    "date": "2026-09-06",
    "highlights": [
      "Modification de la version pour l'infrastructure de publication."
    ]
  },
  {
    "version": "0.13.8",
    "date": "2026-09-06",
    "highlights": [
      "Recherchez et prévisualisez les fichiers de projet, y compris les images, puis ouvrez-les avec l'application par défaut à partir d'une page de visualisation dédiée.",
      "Exécutez le navigateur du panneau de travail en tant que plug-in fourni, avec la même isolation que les autres vues du plug-in.",
      "Conservez les puces du fichier @ après Entrée et pulsez la puce de mode pendant la planification.",
      "Ouvrez uniquement les liens http(s) et mailto à partir du chat, des plugins et des aperçus."
    ]
  },
  {
    "version": "0.13.7",
    "date": "2026-09-06",
    "highlights": [
      "Conservez les réponses AI terminées après le redémarrage, au lieu d'afficher uniquement les messages utilisateur.",
      "Laissez les sous-agents en arrière-plan fonctionner jusqu'à ce que vous les arrêtiez ou que le parent les arrête.",
      "Laissez l'agent choisir un délai d'expiration Bash allant jusqu'à six heures afin que les tâches longues ne soient pas supprimées au bout de 60 secondes."
    ]
  },
  {
    "version": "0.13.6",
    "date": "2026-09-06",
    "highlights": [
      "Conservez les messages utilisateur collés en fonction de leur contenu au lieu de les étendre sur le fil de discussion."
    ]
  },
  {
    "version": "0.13.5",
    "date": "2026-09-06",
    "highlights": [
      "Supprimez le courtier A2A et les outils de conversation peer-to-peer.",
      "Correction des tests d'exécution de l'agent qui ont échoué après la suppression d'A2A."
    ]
  },
  {
    "version": "0.13.4",
    "date": "2026-09-05",
    "highlights": [
      "Ajoutez le turc et un sélecteur de langue consultable dans Paramètres → Général.",
      "Faites du thème un sélecteur de type langage de recherche, y compris les thèmes de plug-in.",
      "Aplatissez la liste des services d'ajout de fournisseurs, ajoutez Xiaomi, Zhipu et Z.AI et rendez le service consultable.",
      "Signaler un problème depuis Paramètres → Infos avec la version et le système d'exploitation déjà renseignés.",
      "Gardez les conversations en streaming dans l'ordre chronologique lorsque la transcription en direct est fusionnée."
    ]
  },
  {
    "version": "0.13.3",
    "date": "2026-09-05",
    "highlights": [
      "Ouvrez immédiatement une nouvelle tâche vers une destination vide, sans conserver la transcription précédente à l'écran.",
      "Traitez une fenêtre de lecture remplie comme complète et conservez la puce tronquée pour les coupes réelles.",
      "Conservez des tours de conversation ultérieurs lors du changement de variantes régénérées, au lieu de restaurer une archive obsolète."
    ]
  },
  {
    "version": "0.13.2",
    "date": "2026-09-05",
    "highlights": [
      "Conservez les brouillons du compositeur non envoyés, y compris les fragments de fichiers, lorsque l'entrée est remontée ou que la fenêtre est masquée.",
      "Démarrez de nouvelles sessions au niveau de réflexion par défaut de la liaison de modèle au lieu de toujours utiliser le plus fort.",
      "Gardez les exécutions de sous-agents développées défilées jusqu'à la dernière sortie, avec un contrôle de passage à la dernière version après avoir fait défiler vers le haut.",
      "Gardez le menu du niveau de réflexion disponible lorsque vous épinglez un niveau pendant qu'un tour est en cours.",
      "Gardez les champs du fournisseur d'ajout entièrement visibles et ciblés dans une fenêtre étroite.",
      "Faites correspondre le splash de démarrage de macOS avec la vitre de la barre latérale afin que la fenêtre ne fasse plus clignoter un panneau opaque."
    ]
  },
  {
    "version": "0.13.1",
    "date": "2026-09-05",
    "highlights": [
      "Insérez des puces de fixation atomiques sur la ligne de saisie du compositeur, avec une hauteur par défaut de trois lignes.",
      "Checkpoint diffuse les réponses afin qu'elles survivent à l'arrêt, à la perte du side-car et à l'arrêt sans réécrire la transcription.",
      "Masquer les réussites dans la boîte de réception de notification.",
      "Supprimez les bordures et les séparateurs d'entrée et affichez les barres de défilement uniquement au survol ou pendant le défilement.",
      "Jouez des mascottes GIF claires et sombres sur l'écran d'accueil vide."
    ]
  },
  {
    "version": "0.13.0",
    "date": "2026-09-04",
    "highlights": [
      "Ajoutez une carte de survol enrichie sur les lignes de session de la barre latérale indiquant l'espace de travail, la branche et l'heure de mise à jour.",
      "Basculez la barre latérale de macOS vers le matériau vibrant sous la fenêtre pour une profondeur de verre plus profonde.",
      "Supprimez la couture du dock de la barre latérale macOS pour un bord en verre sans bordure.",
      "Jouez à des mascottes agitant huit images spécifiques à un thème sur l'écran d'accueil vide.",
      "Correction d'un crash de la barre latérale lors du premier rendu provoqué par une variable référencée vers l'avant."
    ]
  },
  {
    "version": "0.12.4",
    "date": "2026-09-04",
    "highlights": [
      "Conservez le panneau de travail de droite à l'intérieur de la fenêtre de l'application pour que MainChat se redistribue comme la barre latérale gauche.",
      "Redimensionnez le panneau de travail à partir de son séparateur interne avec des commandes de pointeur ou de clavier tout en préservant les limites de la fenêtre.",
      "Déduplication des lectures de transcription paginées pendant le changement de session pour une navigation plus fluide.",
      "Ajoutez un traitement de surface natif de la barre latérale macOS sans modifier le comportement de mise en page de la barre latérale."
    ]
  },
  {
    "version": "0.12.3",
    "date": "2026-09-03",
    "highlights": [
      "Afficher l'utilisation du contexte par rapport à la fenêtre contextuelle publiée du modèle sélectionné.",
      "Maintenez les limites de contexte spécifiques au modèle cohérentes entre les paramètres du fournisseur, Composer et le runtime.",
      "Maintenez le guidage contextuel du Composer stable lors du changement de modèle et pendant les tours actifs."
    ]
  },
  {
    "version": "0.12.2",
    "date": "2026-09-03",
    "highlights": [
      "Correction de la ligne de message utilisateur apparaissant avant la fin de l'aller-retour de l'hôte.",
      "Effacez le brouillon d'invite avant de l'envoyer pour éviter tout contenu obsolète.",
      "Réglez les longues transcriptions sous un voile squelette pour un rendu plus fluide."
    ]
  },
  {
    "version": "0.12.1",
    "date": "2026-09-03",
    "highlights": [
      "Gardez les modèles activés pour la délégation de sous-agents disponibles après avoir enregistré les paramètres du fournisseur et redémarré l'application.",
      "Gardez les réponses en direct visibles lors de la réouverture des sessions."
    ]
  },
  {
    "version": "0.12.0",
    "date": "2026-09-02",
    "highlights": [
      "Coordonnez les sous-agents simultanés via le protocole Agent2Agent (A2A) : découvrez les homologues en cours d'exécution en tant que cartes d'agent, échangez des tâches durables et des messages saisis, et diffusez les mises à jour des tâches, en remplaçant la précédente messagerie des homologues en cours de processus."
    ]
  },
  {
    "version": "0.11.4",
    "date": "2026-09-01",
    "highlights": [
      "Publiez les programmes d'installation natifs macOS Intel DMG et ZIP parallèlement aux versions Apple Silicon.",
      "Gardez les flux de mise à jour macOS unifiés sur les deux architectures natives."
    ]
  },
  {
    "version": "0.11.3",
    "date": "2026-08-31",
    "highlights": [
      "Attribuez à chaque sous-agent son propre modèle à partir d'un catalogue de délégation ou laissez-le hériter du choix de la conversation parent.",
      "Laissez les sous-agents simultanés s'envoyer des messages grâce à des messages d'homologues filtrés par sujets et par thread.",
      "Organisez des tables rondes structurées où plusieurs sous-agents débattent d'un sujet à travers les tours et résument les résultats.",
      "Gardez les contrôles de configuration du modèle (case à cocher de délégation, section de modèle personnalisée et tailles de police) harmonisés entre les panneaux.",
      "Remplacez le texte de l'astuce de délégation par une info-bulle d'icône plus propre."
    ]
  },
  {
    "version": "0.11.2",
    "date": "2026-08-31",
    "highlights": [
      "Basculez entre les conversations récentes sans que la zone de discussion ne clignote : chacune conserve son propre volet et réapparaît exactement comme vous l'avez laissé, position de défilement incluse.",
      "Revenez à une conversation dans laquelle vous aviez fait défiler vers le haut et revenez à cet endroit, alors qu'une session ouverte pour la première fois démarre toujours à son tour le plus récent.",
      "Continuez à lire la conversation en cours pendant qu'une nouvelle se charge, au lieu de regarder la transcription s'assombrir.",
      "Réessayez une invite modifiée même si vous avez laissé le texte inchangé.",
      "Continuez à travailler sur la tâche en cours après un compactage automatique du contexte, au lieu que l'agent ne récupère une demande plus ancienne."
    ]
  },
  {
    "version": "0.11.0",
    "date": "2026-08-30",
    "highlights": [
      "Configurez un fournisseur sous une forme basée sur la découverte qui demande au service d'IA ses propres modèles avant de revenir au catalogue groupé.",
      "Choisissez un modèle dans une liste consultable qui affiche les badges de capacité et la taille du contexte, provenant du catalogue models.dev.",
      "Remplacez les capacités de pièce jointe et le niveau de réflexion par défaut par liaison de modèle, et affichez uniquement les niveaux de réflexion publiés par un modèle.",
      "Lisez une délégation de sous-agent isolée comme sa propre carte avec des lignes de cycle de vie et faites défiler une exécution de délégué étendue au lieu d'étirer la transcription.",
      "Gardez le plan de la conversation accessible pendant le chargement de l'historique et voyez un squelette au lieu d'une liste vide pendant le chargement des sessions.",
      "Collez un gros bloc de texte dans le compositeur et faites-le se répandre dans un fichier de session, en gardant la saisie en dehors du chemin de redistribution.",
      "Conservez une fenêtre là où vous l'avez déposée lorsque vous faites glisser sur les écrans et conservez la bande de la barre de titre réservée sur les pages de destination macOS.",
      "Perdez moins de tours à cause des appels de fichiers et d'outils de recherche rejetés, et à un délai d'expiration de commande donné en millisecondes."
    ]
  },
  {
    "version": "0.10.9",
    "date": "2026-08-28",
    "highlights": [
      "Gérez les compétences, les sous-agents et les serveurs MCP à partir d'un seul atelier de fonctionnalités dans Paramètres, avec des filtres de niveau, une recherche et une suppression confirmée.",
      "Gardez l'atelier de capacités et la bande supérieure des paramètres lisibles dans les deux thèmes, avec une barre d'outils correctement dimensionnée et des contrôles d'état vides.",
      "Gardez les longues conversations réactives tout en faisant défiler, en changeant de session et en survolant la mini-carte, sans que la transcription ne se mette en place.",
      "Chargez chaque ligne de transcription écrite par des versions plus anciennes au lieu d'afficher une session passée comme vide.",
      "Coupez la transcription au niveau du message que vous avez choisi lors de la régénération ou du renvoi d'une modification, et répertoriez toujours une session forkée dans la barre latérale.",
      "Jugez l'activité des sous-agents en fonction de n'importe quelle réponse, limitez les tours de chaque sous-agent intégré et signalez une attente expirée comme étant toujours en cours au lieu d'avoir échoué.",
      "Réessayez un échec transitoire du fournisseur jusqu'à quatre fois avec 1/2/4/8 s d'attente sur un budget partagé par tour, et signalez la tentative réelle à mi-parcours."
    ]
  },
  {
    "version": "0.10.8",
    "date": "2026-08-26",
    "highlights": [
      "Gardez les contrôles de fenêtre natifs de Windows isolés des actions du panneau dans l'ensemble du shell sans cadre.",
      "Offrez aux chats temporaires des espaces de travail isolés afin que leurs fichiers restent séparés du travail du projet.",
      "Restaurez l'amélioration de l'invite dans le lanceur de commandes avec une icône de modèle de bot plus claire.",
      "Révélez les barres de défilement de la barre latérale en survol tout en les gardant silencieuses au repos."
    ]
  },
  {
    "version": "0.10.7",
    "date": "2026-08-25",
    "highlights": [
      "Conservez les commandes d'envoi et d'arrêt du Composer dans un emplacement stable afin que les brouillons et les virages en cours restent alignés.",
      "Conservez l'amélioration des invites disponible à partir du lanceur de commandes sans icône de barre d'outils autonome.",
      "Rendre les barres de défilement latérales plus silencieuses au repos tout en les gardant visibles pendant la navigation."
    ]
  },
  {
    "version": "0.10.6",
    "date": "2026-08-25",
    "highlights": [
      "Afficher les capacités de réflexion pour le modèle exact sélectionné dans Composer, y compris avant la création d'une nouvelle session.",
      "Démarrez de nouvelles sessions au niveau publié le plus fort du modèle de raisonnement sélectionné."
    ]
  },
  {
    "version": "0.10.5",
    "date": "2026-08-25",
    "highlights": [
      "Gardez les contrôles de fenêtre Windows isolés des actions du panneau dans le shell sans cadre.",
      "Ouvrez les dossiers et fichiers de projet Windows de manière fiable, y compris les chemins avec le préfixe de longueur étendue.",
      "Modifiez les fichiers CRLF sans modifier leur style de fin de ligne d'origine."
    ]
  },
  {
    "version": "0.10.4",
    "date": "2026-08-25",
    "highlights": [
      "Afficher uniquement les modèles de fournisseur configurés dans le sélecteur de conversation, tout en gardant les modèles enregistrés disponibles lorsque la découverte n'est pas disponible.",
      "Gardez la bande de contrôle de la fenêtre sans cadre opaque afin que le contenu de la page ne s'affiche jamais via les contrôles natifs.",
      "Maintenez la largeur de la discussion stable lorsque le panneau de travail est ouvert et restaurez les limites de la fenêtre de discussion uniquement après son effondrement."
    ]
  },
  {
    "version": "0.10.3",
    "date": "2026-08-25",
    "highlights": [
      "Améliorez l'amélioration des invites ponctuelles afin de conserver intactes les références de brouillon et de fichier actuelles.",
      "Gardez les actions d'envoi et d'arrêt du compositeur alignées sur le brouillon visible et la session en cours.",
      "Préservez les métadonnées de délégation en arrière-plan pendant les tours de TaskWait et les rechargements du moteur de rendu.",
      "Conservez l'historique et la transcription des sessions forked disponibles immédiatement après le branchement."
    ]
  },
  {
    "version": "0.10.2",
    "date": "2026-08-24",
    "highlights": [
      "Gardez le contenu du chat et le compositeur confortablement centrés lorsque la barre latérale est réduite.",
      "Préparez des pièces jointes volumineuses sans charger l'intégralité du fichier en mémoire, y compris lors de la relecture de l'historique."
    ]
  },
  {
    "version": "0.10.1",
    "date": "2026-08-24",
    "highlights": [
      "Mettez en file d'attente les invites envoyées lorsqu'une exécution est active et diffusez-les dans l'ordre sans perdre le brouillon en cours.",
      "Sous-agents d'arrière-plan liés avec des délais d'inactivité et de durée totale et affichés lorsqu'un délégué expire.",
      "Chargez de longs historiques de sessions dans des pages délimitées et récupérez les messages précédents au fur et à mesure que vous faites défiler vers le haut."
    ]
  },
  {
    "version": "0.10.0",
    "date": "2026-08-21",
    "highlights": [
      "Configurez plusieurs modèles par fournisseur et basculez entre eux directement depuis le compositeur.",
      "Gérez les capacités des agents dans un studio de paramètres repensé avec des blocs de portée et des menus plus clairs.",
      "Exposez l'historique du presse-papiers de l'hôte aux plugins en tant que nouvelle fonctionnalité.",
      "Gardez les sessions vides durables afin qu'elles puissent être affichées et réutilisées après la relance.",
      "Rendre le sélecteur de modèles plus facile à utiliser avec une hiérarchie de fournisseurs plus claire et un défilement régulier.",
      "Indiquez toujours le nombre total de lignes dans les résultats de lecture afin que les fichiers volumineux puissent être paginés de manière fiable.",
      "Récupérez les flux à débit limité de manière plus fiable lors des tentatives.",
      "Révélez les fichiers sélectionnés dans le gestionnaire de fichiers lorsque vous les ouvrez à partir du panneau Fichiers."
    ]
  },
  {
    "version": "0.9.1",
    "date": "2026-08-20",
    "highlights": [
      "Faites en sorte que les icônes de projet épinglées soient distinctes afin qu'elles soient plus faciles à reconnaître dans la barre latérale.",
      "Empêcher l'activité du sous-agent de rester bloquée en cours d'exécution une fois qu'elle est terminée.",
      "Alignez plus étroitement les pages et les panneaux du plugin avec le reste du chrome de l'application.",
      "Réduisez la saisie et la latence d'envoi dans le compositeur.",
      "Faites défiler les longues transcriptions plus facilement et évitez les flashs lorsque vous changez de session.",
      "Restaurez la ligne de support de la maison vide et la disposition du compositeur alignée en bas."
    ]
  },
  {
    "version": "0.9.0",
    "date": "2026-08-20",
    "highlights": [
      "Parcourez les fichiers de projet dans le panneau Fichiers fourni et ouvrez-les avec l'application par défaut du système d'exploitation.",
      "Ajoutez des vues isolées fournies par le plugin au panneau de travail et gardez visibles la provenance du marché et le statut de la version retirée.",
      "Supprimez le terminal interactif intégré tout en conservant la sortie Bash dans la conversation et les shells interactifs dans le terminal externe.",
      "Limites de taux de tentatives du fournisseur en place sans messages d'assistant en double, puis proposez Continuer lorsque le budget de nouvelle tentative est épuisé.",
      "Utilisez un résumé contextuel compact pour voir d'un seul coup d'œil l'utilisation du modèle, des outils, du cache et du compactage.",
      "Enseignez les cinq commandes principales de la session via des astuces de commandes slash localisées dans le compositeur.",
      "Gardez les compositeurs de la maison et des conversations alignés tandis que leurs conseils de bienvenue et de commande tournent en douceur."
    ]
  },
  {
    "version": "0.8.1",
    "date": "2026-08-19",
    "highlights": [
      "Connectez-vous à plusieurs comptes de fournisseurs et choisissez le compte utilisé pour chaque fournisseur.",
      "Utilisez les capacités de chaque modèle pour décider quand les pièces jointes d'images sont prises en charge.",
      "Choisissez l'effort de raisonnement directement auprès du compositeur pour les modèles qui l'exposent.",
      "Conservez une instance QianNing Agent par répertoire de données pour éviter les sessions conflictuelles.",
      "Organisez les paramètres en groupes plus clairs et simplifiez la gestion des comptes des fournisseurs.",
      "Gardez les sous-agents intégrés alignés sur le mode d'autorisation de la conversation parent."
    ]
  },
  {
    "version": "0.8.0",
    "date": "2026-08-17",
    "highlights": [
      "Déléguez les sous-agents d'arrière-plan et attendez leurs résultats sans bloquer la conversation.",
      "Augmentez le nombre maximum de sous-agents en cours d'exécution à 10 et appliquez la portée d'autorisation de chaque agent au travail délégué.",
      "Ajoutez des sous-agents explorateur et fixateur intégrés pour les tâches courantes en arrière-plan.",
      "Demandez une fois si la fermeture de la fenêtre doit être réduite au plateau ou quitter, puis rappelez-vous le choix.",
      "Laissez les panneaux de plugins suivre la langue et le mode couleur de l'application.",
      "Réessayez les erreurs de limite de débit à mi-parcours dans le même tour au lieu d'arrêter la réponse.",
      "Récupérez les exécutions du plan approuvées après une interruption du side-car.",
      "Empêchez les avis d'accident de side-car de briser une vitre déjà disparue."
    ]
  },
  {
    "version": "0.7.0",
    "date": "2026-08-15",
    "highlights": [
      "Restreindre l'accès aux fichiers du plugin à la portée de fichier déclarée de chaque plugin et envoyer les fichiers supprimés à la corbeille pour une récupération facile.",
      "Afficher la portée du fichier déclaré de chaque plugin à côté de ses autorisations.",
      "Confinez les requêtes réseau des plugins à la liste autorisée de domaine déclarée de chaque plugin.",
      "Transférez les canaux inconnus du panneau de plug-in vers le plug-in afin que des intégrations plus approfondies continuent de fonctionner.",
      "Empêche la réduction de la barre latérale de scintiller lorsqu'elle est activée.",
      "Ancrez les modifications de l'agent sur une ligne afin qu'une modification interrompue soit récupérée correctement au lieu de terminer le tour en silence.",
      "Harmonisez la hiérarchie typographique des cartes pour une interface plus cohérente.",
      "Mettez à niveau le shell du bureau et le runtime de l'agent vers les dernières versions d'Electron et de pi."
    ]
  },
  {
    "version": "0.6.0",
    "date": "2026-08-14",
    "highlights": [
      "Ouvrez l'inspecteur d'utilisation du contexte en cliquant pour voir les statistiques des jetons et du cache.",
      "Basculez la visibilité du panneau de travail avec un nouveau raccourci clavier.",
      "Conservez les brouillons de nouvelles tâches hors de l'historique jusqu'à l'envoi du premier message.",
      "Ajoutez un sélecteur de polices global personnalisé avec des polices OFL groupées pour une typographie personnalisée.",
      "Mémorisez les plugins récemment utilisés dans le lanceur pour un accès plus rapide.",
      "Ajoutez le chemin de la session de copie au menu contextuel pour le mode développeur.",
      "Correction des problèmes d'écrêtage du sélecteur de polices et de réinitialisation du système par défaut.",
      "Conservez macOS QianNing Agent dans le Dock et Cmd+Tab après la fermeture de la fenêtre.",
      "Gardez la transcription du chat épinglée lorsque le compositeur s'effondre après l'envoi.",
      "Donnez au panneau de travail un véritable état vide avec des conseils plus clairs."
    ]
  },
  {
    "version": "0.5.11",
    "date": "2026-08-13",
    "highlights": [
      "Ajoutez une disponibilité hors ligne et une actualisation des métadonnées pour le marché des plugins.",
      "Mettez en cache les brouillons du compositeur par conversation pour une récupération de session plus rapide.",
      "Localisez les titres des panneaux du plugin et adaptez le chrome de la fenêtre du panneau.",
      "Correction de la couleur des touches de la mascotte sur les surfaces sombres.",
      "Réduisez la latence des raccourcis du lanceur macOS pour des interactions plus rapides."
    ]
  },
  {
    "version": "0.5.10",
    "date": "2026-08-13",
    "highlights": [
      "Affinez le chrome de la fenêtre du panneau du plugin et les zones de sécurité afin que le contenu du plugin reste à l'écart des contrôles natifs.",
      "Améliorez la hiérarchie des pages Plugins et réduisez la copie de présentation pour un flux de travail d'extension plus clair.",
      "Utilisez l'icône de modèle de barre d'état macOS correcte pour une apparence plus nette de la barre de menus."
    ]
  },
  {
    "version": "0.5.9",
    "date": "2026-08-13",
    "highlights": [
      "Faites en sorte que le mode Objectif utilise la gestion automatique des autorisations pour un flux de travail plus cohérent.",
      "Préchauffez le lanceur global de plugins pour qu'il s'ouvre plus rapidement, y compris lorsqu'une autre application est ciblée.",
      "Donnez aux panneaux de plugins un chrome de fenêtre natif avec des contrôles fiables de réduction, d'agrandissement et de fermeture.",
      "Actualisez le site de documentation bilingue avec des guides et spécifications complets en anglais et en chinois simplifié."
    ]
  },
  {
    "version": "0.5.8",
    "date": "2026-08-12",
    "highlights": [
      "Restaurez le lanceur global de plug-in Windows Alt+Space, y compris lorsqu'une autre application est ciblée.",
      "Gardez QianNing Agent disponible dans la barre d'état système lorsqu'il est réduit sur macOS, Windows et Linux.",
      "Améliorez la lisibilité du menu de sélection natif dans les thèmes clairs et sombres."
    ]
  },
  {
    "version": "0.5.7",
    "date": "2026-08-12",
    "highlights": [
      "Ajoutez des questions Asktool avec des réponses personnalisées à sélection unique, à sélection multiple, des flux de saut et de refus.",
      "Gardez visible la progression de plusieurs questions avec des indicateurs de réponses, de réponses sans réponse et de sauts.",
      "Placez les questions interactives dans la même surface d'approbation du compositeur que les approbations du plan et des objectifs.",
      "Simplifiez les cartes d'approbation et mémorisez le mode d'approbation sélectionné pour la prochaine demande."
    ]
  },
  {
    "version": "0.5.6",
    "date": "2026-08-11",
    "highlights": [
      "Ouvrez les plugins installés à partir d'un lanceur de clavier global sans quitter l'espace de travail actuel.",
      "Réduisez les informations détaillées sur la réflexion, les outils et les sous-agents pour que les longues conversations restent lisibles.",
      "Gardez la configuration des tâches disponible pendant les tours actifs et affichez les statistiques de débit après l'arrêt.",
      "Affinez la hiérarchie des coins dans l'interface pour un regroupement visuel plus clair."
    ]
  },
  {
    "version": "0.5.5",
    "date": "2026-08-11",
    "highlights": [
      "Visualisez les sous-agents parallèles et leurs relations entre les tâches directement dans la conversation.",
      "Gardez les références de fichiers collées compactes et restaurez leurs puces après l'arrêt d'un tour.",
      "Conserver les contrôles de mode disponibles lors de la création de la session et la transcription épinglée après l'envoi.",
      "Récupérez plus facilement lorsque les outils natifs reçoivent un chemin de fichier incorrect.",
      "Améliorez les actions du pied de page de la barre latérale et les liens intégrés dans les messages des utilisateurs."
    ]
  },
  {
    "version": "0.5.4",
    "date": "2026-08-08",
    "highlights": [
      "Affinez la mascotte de la maison vide avec des changements de pose au repos plus lents et une lecture continue en survol."
    ]
  },
  {
    "version": "0.5.0",
    "date": "2026-08-07",
    "highlights": [
      "Exécutez des sous-agents limités derrière un outil de tâches, avec des agents définis par l'utilisateur, des modèles épinglés, une attribution et une persistance de session.",
      "Gérez les sous-agents des extensions avec des recharges de registre et un statut de lecture seule plus clair.",
      "Préparez et installez des points de contrôle contextuels pendant les temps d'inactivité tout en préservant l'historique des transcriptions et en affichant les lignes de compactage et les avertissements.",
      "Ajoutez le mode Objectif comme deuxième mode de contrat et conservez les références de fichiers collées via les commandes de mode.",
      "Restaurez les sous-agents et les panneaux sauvegardés par l'hôte lorsque l'hôte se reconnecte, avec des diagnostics de démontage de routine plus silencieux.",
      "Polissez les surfaces du panneau de travail et des extensions avec des métadonnées, des commandes et un contraste de thème sombre plus clairs."
    ]
  },
  {
    "version": "0.4.3",
    "date": "2026-08-05",
    "highlights": [
      "Complétez le flux de travail du plan Agent uniquement avec des points de contrôle Markdown durables, une approbation et une exécution en file d'attente.",
      "Ajoutez des serveurs MCP et des compétences à l'échelle du projet avec un contrôle de portée d'extensions.",
      "Renforcez les autorisations de chemin externe et la portée de la recherche native dans les espaces de travail.",
      "Fermez les surfaces d'approbation du plan après que les commandes de résolution et de mode ont commuté la session active.",
      "Les longues conversations se compactent automatiquement : la transcription conserve chaque message, marque l'endroit où chaque compactage a eu lieu et vous avertit afin que vous puissiez décider de démarrer ou non une nouvelle session."
    ]
  },
  {
    "version": "0.4.2",
    "date": "2026-08-03",
    "highlights": [
      "Afficher le taux de réussite du cache contextuel dans l'en-tête de la transcription du chat pour une meilleure transparence."
    ]
  },
  {
    "version": "0.4.1",
    "date": "2026-08-02",
    "highlights": [
      "Mettez à jour les versions de GitHub et mettez à jour automatiquement les liens vers le référentiel canonique QianNing Agent.",
      "Actualisez la documentation du projet, du plug-in et de la version pour utiliser le nom du référentiel QianNing Agent."
    ]
  },
  {
    "version": "0.4.0",
    "date": "2026-08-01",
    "highlights": [
      "Les plugins peuvent désormais apporter des compétences, des thèmes, des serveurs MCP, des services résidents et un bus de messages inter-plugin.",
      "Le SDK du plugin déclare tous les nouveaux types de fonctionnalités afin que les auteurs puissent les activer à partir du manifeste.",
      "Le noyau de l'hôte valide les contributions aux capacités et dérive automatiquement les autorisations par plugin.",
      "L'invite système de l'agent inclut désormais les compétences déclarées par le plugin pour les conversations prenant en charge les outils.",
      "Page des plugins repensée avec un sélecteur de modèles, un rechargement à chaud lors de la sauvegarde et des outils de création.",
      "La création d'un plugin à partir d'un modèle ouvre désormais le dossier échafaudé en tant que projet.",
      "Menu d'en-tête du panneau de travail unifié avec des commandes plus claires et des actions contextuelles.",
      "Styles divisés en partiels par surface ; CSS en double et mort supprimé."
    ]
  },
  {
    "version": "0.3.0",
    "date": "2026-07-31",
    "highlights": [
      "L'archive du projet Paramètres affiche désormais les sections groupées (Épinglé/Tout/Archivé) avec le nombre par section, la recherche en direct et les contrôles de tri.",
      "La largeur du quai du panneau de travail est plus étroite pour de meilleures proportions de disposition.",
      "Correction du style du commutateur sur la piste dans le thème clair."
    ]
  },
  {
    "version": "0.2.11",
    "date": "2026-07-31",
    "highlights": [
      "La recherche globale trouve désormais les discussions, les pages, les paramètres et les commandes intégrées ou de plug-in en un seul endroit.",
      "Les contrôles d'apparence utilisent désormais des cartes d'aperçu de thème et de langue, avec une langue automatique suivant correctement les paramètres régionaux du système d'exploitation.",
      "Les paramètres comportent désormais des sections dédiées à l'IA et aux raccourcis pour une navigation plus claire.",
      "L'agent charge désormais les instructions du projet AGENTS.md/CLAUDE.md en couches, avec des éditeurs pour AGENTS.md globaux et du projet.",
      "L'archive du projet recherche désormais les titres de session et affiche l'activité la plus récente en premier, le nombre de sessions, les horodatages et l'historique extensible.",
      "Correction d'un échec de démarrage du bureau causé par la régression de préchargement en bac à sable.",
      "Réduisez d'environ 55 % l'empreinte des applications décompressées macOS auditées tout en conservant la coloration syntaxique hors ligne et la prise en charge native des terminaux."
    ]
  },
  {
    "version": "0.2.10",
    "date": "2026-07-30",
    "highlights": [
      "Ajoutez une barre supérieure de conversation de style Codex/WorkBuddy avec des commandes améliorées.",
      "Actualisez la transcription du chat et le style de prose markdown pour une meilleure lisibilité.",
      "Unifiez l'en-tête du panneau de travail avec le menu contextuel et animez le réduction de la barre latérale.",
      "Combinez les lanceurs d'outils en une seule liste déroulante pour une interface plus propre.",
      "Ancrez le panneau de travail à l'intérieur d'une fenêtre fixe au lieu de l'agrandir.",
      "Améliorer les contrôles de la barre supérieure : bascule de déduplication, protection des contrôles, alignement macOS."
    ]
  },
  {
    "version": "0.2.8",
    "date": "2026-07-29",
    "highlights": [
      "Les invites et paramètres de mise à jour ouvrent désormais les notes de version localisées complètes.",
      "Les animations d'expansion et de réduction du panneau de travail sont plus fluides.",
      "Les longues conversations compactent de manière plus fiable les lots de résultats d'outils surdimensionnés."
    ]
  },
  {
    "version": "0.2.7",
    "date": "2026-07-28",
    "highlights": [
      "Les réponses Markdown peuvent restituer les images, l'audio et la vidéo en ligne.",
      "Les images distantes s'affichent avec une politique de sécurité du contenu mise à jour.",
      "Le balisage des médias est nettoyé afin que seules les balises sûres soient autorisées."
    ]
  },
  {
    "version": "0.2.6",
    "date": "2026-07-28",
    "highlights": [
      "Les points de contrôle contextuels aux limites de virage compactent les longues discussions sans masquer l'historique.",
      "Changement de conversation plus fluide avec des transcriptions mises en cache et un cadre stable.",
      "Les outils ancrés conservent une largeur fixe afin que le chat reste lisible à côté du panneau de travail.",
      "Le menu Projet peut ouvrir le dossier dans votre gestionnaire de fichiers système.",
      "Les lignes d'invite du compositeur n'affichent plus d'icône de marque principale."
    ]
  },
  {
    "version": "0.2.5",
    "date": "2026-07-28",
    "highlights": [
      "Navigation dans le panneau de travail repensée avec un rail d'outils plus clair.",
      "Le redimensionnement des fenêtres s'effectue en fonction des panneaux, de sorte que la disposition reste prévisible.",
      "Les rendus en streaming sont isolés pour une interaction plus vive.",
      "Les nouvelles séances de raisonnement utilisent par défaut la réflexion maximale lorsqu'elles sont disponibles.",
      "La transcription reste épinglée au dernier message après son envoi."
    ]
  },
  {
    "version": "0.2.4",
    "date": "2026-07-28",
    "highlights": [
      "Les puces Composer gardent les descendeurs entièrement visibles.",
      "Pi-ai mis à jour pour les nouveaux modèles Claude, y compris le support Opus 5."
    ]
  },
  {
    "version": "0.2.3",
    "date": "2026-07-28",
    "highlights": [
      "Copie du shell réécrite dans un langage utilisateur simple dans tous les paramètres régionaux.",
      "Sélection, étiquettes CJK et polissage du mouvement de survol.",
      "Surfaces lumineuses du panneau de travail et des paramètres raffinées.",
      "Les installations préliminaires découvrent désormais les nouvelles versions stables de GitHub."
    ]
  },
  {
    "version": "0.2.2",
    "date": "2026-07-27",
    "highlights": [
      "Marché de plugins avec catalogue à distance officiel et volets de détails.",
      "Panneaux de plugins isolés et API fermées à haut risque.",
      "Cliquez avec le bouton droit sur les barres d'outils de section pour créer des projets ou des sessions.",
      "Splash de démarrage, mouvement plus fluide et polissage i18n.",
      "La navigation supérieure du panneau de travail prend en charge le clic droit pour ouvrir les outils."
    ]
  },
  {
    "version": "0.2.1",
    "date": "2026-07-27",
    "highlights": [
      "Les outils du panneau de travail sont conservés par conversation.",
      "L'entrée de révision est limitée à la session qui a effectué les modifications."
    ]
  },
  {
    "version": "0.2.0",
    "date": "2026-07-27",
    "highlights": [
      "La barre latérale sépare les projets et les sessions avec un statut de tâche plus clair.",
      "Forkez ou modifiez les réponses de l'assistant ; barres d'outils de message composées uniquement d'icônes.",
      "Entrée de révision de l'espace de travail après des modifications de fichier réussies.",
      "Mappages de raccourcis clavier et mode développeur pour DevTools.",
      "Le catalogue de modèles pi est l'autorité pour les modèles de fournisseurs.",
      "Le contrôle de réflexion se trouve à côté du mode dans le compositeur."
    ]
  },
  {
    "version": "0.1.1",
    "date": "2026-07-26",
    "highlights": [
      "Première version publique : premier client de bureau local d'agent de codage d'IA.",
      "Modes Chat et Agent avec streaming, niveaux de réflexion et gestion des modèles.",
      "Outils d'espace de travail avec contrôle des autorisations, terminal, navigateur et révision git.",
      "Noyau de l'hôte Rust pour le stockage, les secrets, les sessions et les notifications.",
      "Fondation du plugin et double interface utilisateur anglais/简体中文.",
      "Vérifications des mises à jour par rapport aux versions de GitHub (dans l'application si elles sont prises en charge)."
    ]
  }
];

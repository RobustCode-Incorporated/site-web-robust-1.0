# Prompt ORCHESTRE · Robust Lab, épisode 01

Colle ce prompt dans Claude Code (ou un autre agent de code) dans un dossier vide. Il construit un orchestrateur
d'entreprise que tu pilotes depuis Telegram, hébergé en ligne (Vercel + Neon), sans rien qui tourne sur ton ordinateur.

---

Tu es mon ingénieur. Construis un orchestrateur d'entreprise piloté depuis Telegram.

## Ce qu'il doit faire
1. Un bot Telegram qui ne répond qu'à moi. Appairage : la première personne qui envoie `/start <CODE>` (CODE dans la
   variable TELEGRAM_PAIR_CODE) devient la seule autorisée. Tout autre compte reçoit « Accès réservé ».
2. Des missions (tâches) en base : moteur, agent responsable, titre, statut (à faire, en cours, bloquée, faite, échec),
   priorité, critère de réussite, critère d'arrêt.
3. Les commandes : `/rapport` (rapport du jour), `/missions` (missions ouvertes avec des boutons « Fait »),
   `/encaisse` (argent encaissé), `/ajoute <texte>` (nouvelle mission), `/passage` (lancer un passage maintenant).
4. Un passage quotidien (cron Vercel, 1 fois par jour) qui : reprend les tâches interrompues (bail expiré), exécute les
   missions automatiques dues, relance les échecs avec un délai croissant (15 min, 1 h, 4 h) puis les marque en échec
   après 3 essais, marque « bloquée » une mission à qui il manque une clé ou une validation, et m'envoie le rapport
   du jour sur Telegram.
5. L'argent encaissé vient uniquement de Stripe, par webhook (signature vérifiée sur le corps brut), un enregistrement
   par paiement (idempotent), les remboursements en négatif. Jamais de chiffre estimé.
6. Les questions libres sont envoyées à Claude avec les faits de la base (encaissé, missions ouvertes) et il répond en
   2 à 4 phrases, dans la langue de ma question. Sans clé Anthropic, le bot le dit et ne répond qu'aux commandes.

## Les règles
- L'IA propose, le code vérifie, l'humain décide : le bot n'envoie aucun e-mail à un client, ne paie rien, ne publie rien.
- Le webhook Telegram vérifie l'en-tête `X-Telegram-Bot-Api-Secret-Token`. Tous les secrets sont dans les variables
  d'environnement, jamais dans le code.
- Les dates des tâches viennent de l'horloge de l'application, pas de la base, pour que les tests soient fiables.

## La technique
- Fonctions Vercel en JavaScript (ESM), base Neon Postgres avec `@neondatabase/serverless`, SDK officiel
  `@anthropic-ai/sdk` pour Claude. Pas de framework.
- Fichiers : `api/telegram.js` (webhook), `api/tick.js` (cron, protégé par CRON_SECRET), `api/stripe-webhook.js`,
  `api/telegram-setup.js` (branche le webhook et enregistre les commandes), `db/*.sql` (migrations), `lib/`.
- Tests avec `node --test` : logique pure (relances, conversion de devises, rapport) et un test d'intégration sur une
  branche Neon de test, jamais sur la production.
- Variables : DATABASE_URL, CRON_SECRET, ORCH_ADMIN_TOKEN, TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET,
  TELEGRAM_PAIR_CODE, STRIPE_WEBHOOK_SECRET, ANTHROPIC_API_KEY (avec une limite de dépense mensuelle).

## Livraison
Écris le code et les tests, fais-les passer, puis donne-moi la liste exacte des étapes : créer le bot avec @BotFather,
créer le projet Neon, déployer sur Vercel, ajouter les variables, appeler `/api/telegram-setup`, envoyer `/start <CODE>`.

---

Option voix : un petit programme sur ton ordinateur peut transcrire tes vocaux (faster-whisper) et répondre avec une
voix de synthèse. Demande-le à ton agent quand la version texte marche.

Fait par Robust Code. Nous l'utilisons tous les jours pour piloter notre propre entreprise.

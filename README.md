# Mon Zem

Application mobile-first en français pour une démonstration à Cotonou. Nuxt 4, Vue 3 et Tailwind CSS. Les polices et les illustrations sont servies localement.

## Lancement

Utiliser Node.js 24.15 ou plus récent dans la branche 24 et npm.

```sh
npm ci
npm run dev -- --port 3087
```

Ouvrir http://localhost:3087. Pour vérifier la version de production, arrêter le serveur de développement puis lancer les commandes suivantes.

```sh
npm test
npm run build
HOST=127.0.0.1 PORT=3087 node .output/server/index.mjs
```

## Démonstration

1. Suivre les trois étapes ou choisir « Passer ». Les visites suivantes ouvrent la saisie. Le menu permet de revoir le guide. La préférence système de réduction des animations rend les scènes statiques.
2. Tester les valeurs fictives suivantes dans « Numéro du maillot ».

| Saisie | Résultat attendu |
| --- | --- |
| `01571816` | Arnaud Koudjo · BJ 6158 TM (exemple cliquable) |
| `01234567` | Joël Agossou · BJ 4821 RB |
| `823691` | Serge Dossou · BJ 7352 CY |
| `01742836` | Koffi Soglo · BJ 2194 GP |
| `02123456` ou `12345` | Format invalide |
| `01999999` ou `234567` | Numéro introuvable dans la démo |

3. Sélectionner « Signaler un incident ». Vérifier le préremplissage, puis effacer le numéro. Saisir le 12 juin 2026 à 18 h 30, « Marché Dantokpa » et « Essai fictif. Maillot illisible au départ. ». Enregistrer et copier la référence.
4. Ouvrir « Vue agent » depuis la confirmation ou le menu. Déplier la fiche. Vérifier que le numéro est « Non renseigné ». Recharger et rouvrir la vue sur le même navigateur, avec le même profil, protocole, hôte et port.
5. Pour effacer les essais et réinitialiser le guide, supprimer les données du site dédié à cette démo dans le navigateur.

## Périmètre

Un Zémidjan est un conducteur de taxi-moto. À Cotonou, les usagers font appel à ces conducteurs pour leurs déplacements quotidiens, notamment au départ des marchés et des gares. La comparaison de la plaque avec la fiche aide à repérer un écart. Elle ne garantit ni l’identité réelle du conducteur ni la sécurité du trajet.

Aucun accès au registre municipal. La recherche dans [le service de démonstration](app/services/demo.ts) compare des chaînes exactes. Les deux formats viennent du cahier des charges. Toute équivalence reste à confirmer avec la mairie. Le formulaire accepte un numéro absent ou partiel.

Les fonctions de lecture et d’écriture utilisent localStorage. Les références sont locales. La vue agent est accessible à toute personne utilisant ce profil de navigateur. Utiliser uniquement des faits fictifs. Aucune notification, transmission aux autorités ou prise en charge d’urgence. Avant un pilote réel, convenir avec la mairie du registre et des données communicables, du destinataire, de l’authentification des agents, des droits d’accès et de la conservation. Remplacer les fonctions locales par des appels au service autorisé.

## Recherche et direction artistique

- [Banouto, enquête sur le métier de Zémidjan](https://www.banouto.bj/investigation-reportages/article/20200824-benin-zemidjan-solution-informelle-tout-terrain-contre-chomage) décrit la chemisette jaune dotée d’un matricule. Le contraste entre le jaune et les chiffres vert foncé guide le regard.
- [TV5MONDE, Chauffeur zém (Bénin)](https://enseigner.tv5monde.com/fiches-pedagogiques-fle/embed/chauffeur-zem-benin) montre les déplacements dans la circulation, les commerces en bord de rue, les bras fléchis sur le guidon et les roues à rayons. Des images du reportage ont servi à étudier la posture et le mouvement.
- [La Météo, Des « zéms » à cheval entre la moto en ville et la houe dans les champs au village](https://www.lameteo.info/benin-des-zems-a-cheval-entre-la-moto-en-ville-et-la-houe-dans-les-champs-au-village/) décrit la prise en charge des voyageurs en bord de voie et l’uniforme jaune à Cotonou et Abomey-Calavi. Le texte était accessible, les vidéos intégrées renvoyaient une erreur 404.
- [SLICE, documentaire sur le Bénin](https://www.youtube.com/watch?v=HYyUhD8ZAVI) complète le contexte du métier. Seuls le descriptif et des images d’aperçu ont été consultés. Le phare et les rétroviseurs de la moto illustrent le profil des petites routières.

Les photos fournies inspirent la vue arrière de trois quarts, le casque sombre, les manches blanches, le jean, la selle longue et la plaque sous le feu. Le premier visuel identifie une Bajaj Boxer MS 100S. Les marquages varient et les pièces jointes ne permettent pas de confirmer la mention NPC ni le format actuel. Le placement de NPC au-dessus du numéro fictif 01234567 suit le brief. Les illustrations originales du conducteur et du décor ont été générées séparément, puis composées et animées en SVG et CSS.

## Partage et installation

Le lien public [Mon Zem](https://mon-zem.vercel.app/) utilise une carte Open Graph et Twitter de 1 200 × 630 pixels. En cas de changement de domaine, modifier la constante `site` dans la configuration Nuxt.

En production, ouvrir l’application en ligne une première fois pour mettre ses ressources en cache. Le menu affiche « Installer Mon Zem » quand le navigateur propose l’installation. Sur iPhone, utiliser le menu de partage de Safari puis « Sur l’écran d’accueil ». Les vérifications fictives et les signalements locaux restent disponibles hors connexion. La suppression des données du site efface aussi les signalements.

Pour tester la PWA en local, utiliser la version de production sur localhost. Le service worker est désactivé pendant le développement.

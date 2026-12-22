---
title: Contenu
description: Parcourez les pages d'un site, éditez leur Markdown et leur front matter, ajoutez des images, et prévisualisez le résultat.
---
# Contenu

La section **Contenu** d'un site (`Ctrl/⌘+2`) est l'endroit où vous écrivez : l'arborescence des pages à gauche, l'éditeur Markdown au centre, et le **Front matter**, le **Plan** et l'**Historique** de la page à droite.

![L'éditeur Markdown, avec l'arborescence des pages et la page rendue](/images/screenshots/content.png "Éditeur Markdown")

## Arborescence des pages

L'arborescence liste les pages du dossier `pages/`, dossiers en premier. Chaque page affiche son titre (ou son nom de fichier : basculez avec le bouton de la barre d'outils), et des badges :

- une icône d'œil barré pour un **brouillon** (`draft: true` ou `published: false`) ;
- la **langue** d'une page traduite (par ex. `about.fr.md`) ;
- la **date** de la page ;
- une loupe violette pour une page **[à relire](#relecture)** (sa note en infobulle) ;
- une icône d'alerte rouge si son front matter est **invalide**.

**Filtrer…** cherche dans les chemins et les titres. Le menu **Filtres et tri**, à côté, affiche ou masque les brouillons, n'affiche que les pages à relire ou que les pages d'une langue, et trie les pages de chaque dossier par **Nom du fichier**, **Titre**, **Date** ou **Dernière modification** (les dossiers restent triés par nom) ; le site garde ces choix jusqu'à ce que vous quittiez l'application. Les flèches du clavier déplacent dans l'arborescence, et ouvrent ou ferment les dossiers.

Faites un clic droit sur une page pour ses actions :

| Action | Raccourci | Description |
|--------|-----------|-------------|
| **Ouvrir** | | Ouvre la page dans l'éditeur. |
| **Voir dans la preview** | | Ouvre la page dans le navigateur, si la [preview](build-preview-diagnosis.md#preview) est lancée. |
| **Ouvrir dans l'éditeur externe** | | Ouvre le fichier dans votre éditeur (voir les [Préférences](preferences.md#editeur)). |
| **Afficher dans l'Explorateur / le Finder** | | Affiche le fichier dans le gestionnaire de fichiers. |
| **Renommer…** | `F2` | Renomme la page, ou la déplace : saisissez un autre dossier dans son chemin. |
| **Dupliquer** | `Ctrl/⌘+D` | Copie la page à côté (`nom-copie.md`), et ouvre la copie. |
| **Mettre à la corbeille** | `Suppr` | Met le fichier à la corbeille du système, d'où vous pouvez le restaurer. |

### Dossiers

Faites un clic droit sur un dossier pour y créer une page (**Nouvelle page ici…**) ou un dossier (**Nouveau dossier…**), pour le **Renommer / déplacer** (ses pages le suivent), ou pour le mettre à la corbeille avec tout son contenu. Un clic droit sur l'espace vide sous l'arborescence crée une page ou un dossier à la racine. Un dossier vide reste dans l'arborescence.

### Déplacer et sélectionner des pages

Glissez une page sur un dossier (ou sur une page de ce dossier) pour l'y déplacer, ou sur l'espace vide sous l'arborescence pour la déplacer à la racine. Un dossier se glisse de la même façon.

Sélectionnez plusieurs pages avec `Ctrl/⌘+clic` (une page de plus) ou `Maj+clic` (une suite de pages) : glissez-les ensemble, ou, depuis leur menu ou le bandeau sous l'arborescence, **Marquer comme brouillons**, **Retirer des brouillons**, **Demander une relecture**, **Marquer comme relues** ou mettez-les à la corbeille (`Suppr`).

En [mode Rédaction](writing-mode.md), les dossiers des sections du profil ne peuvent pas être renommés, déplacés ou supprimés.

### Mettre à jour les liens

Une fois des pages déplacées (renommées, glissées, ou leur dossier renommé ou glissé), Cecil Desktop cherche les liens des autres pages vers leurs anciennes adresses (`/blog/article/`) ou identifiants (`page:blog/article`), et propose de les **Mettre à jour**. Seul le texte des pages est modifié.

**Garder aussi les anciennes adresses** ajoute l'ancienne adresse de chaque page à sa variable `alias` : Cecil redirige de celle-ci vers la page, pour les liens d'autres sites et les favoris.

## Créer une page

Cliquez sur **+** (**Nouvelle page**) au-dessus de l'arborescence, et saisissez le chemin du fichier dans `pages/`, par ex. `blog/mon-article.md` : le nom est converti en slug, et la page est créée avec `cecil new:page`, à partir du modèle de sa section s'il y en a un (`models/`). **Préfixer le nom par la date du jour** ajoute `AAAA-MM-JJ-` devant. **Modèle** indique le modèle dont part la page, et propose les autres modèles du site.

### Traduire une page

Quand le site a plusieurs langues, la langue de la page ouverte (par ex. **FR**) est un menu dans la barre de l'éditeur : il ouvre les versions de la page dans les autres langues, ou crée celle qui manque (**Créer la version …**) : une copie de la page à côté, nommée avec la langue (`about.en.md`), en brouillon à traduire.

:::tip
Les versions d'une page partagent son chemin sans la langue (`about.fr.md` est la version française de `about.md`), ou sa variable `langref`.
:::

### Modèles de pages

En mode Gestion, le groupe **Modèles** sous l'arborescence liste les modèles du site : `models/<section>.md` pour les nouvelles pages d'une section, `models/default.md` pour celles à la racine. Ouvrez un modèle pour l'éditer comme une page : `%title%` et `%date%` y sont remplacés par le titre et la date du jour quand une page en est créée ; un modèle peut aussi utiliser des expressions Twig, comme le titre ou la date de la page.

**Nouveau modèle** crée le modèle d'une section, prérempli avec les champs requis de son [schéma](#schema-de-pages) s'il en a un. Sans modèle, les nouvelles pages partent de celui de Cecil.

## Écrire

L'éditeur colore la syntaxe Markdown. Sa barre d'outils met en forme le texte : titres, **gras** (`Ctrl/⌘+B`), *italique* (`Ctrl/⌘+I`), barré, code (`Ctrl/⌘+E`), lien, lien vers une page du site, image, listes, liste de tâches, citation, bloc de code, tableau et séparateur. Cliquez à nouveau sur un bouton pour retirer sa mise en forme. Les boutons qui ne tiennent pas passent dans le menu **…**.

**Lien vers une page du site** insère un lien vers une page choisie par son titre ou son fichier. C'est un lien Cecil (`page:…`) : il suit la page, même si son adresse change. Les liens vers des pages que le site n'a pas sont soulignés : survolez-en un pour le remplacer par la page du même nom, ou pour choisir la page.

Le sélecteur **Affichage** change la disposition, conservée pour les pages suivantes :

- **Éditeur** : le Markdown seul ;
- **Côte à côte** : le Markdown et la page rendue, qui défile avec l'éditeur ;
- **Rendu** : la page rendue seule.

La page rendue est convertie comme le fait Cecil (options Markdown du site, notes, coloration du code) et rafraîchie pendant la saisie, mais sans les templates du site : pour voir la page dans sa mise en page, utilisez **Voir dans la preview** (icône d'œil), une fois la preview lancée.

Le **mode concentration** (`Ctrl/⌘+Maj+Entrée`, ou le menu **…**) masque tout sauf le texte ; `Échap` en sort.

La barre d'état affiche le nombre de mots, le temps de lecture estimé et la position du curseur.

## Enregistrer

Enregistrez avec **Enregistrer** ou `Ctrl/⌘+S`. Un point à côté du titre signale des modifications non enregistrées : Cecil Desktop demande avant de les abandonner quand vous ouvrez une autre page ou quittez l'écran. Il n'y a pas d'enregistrement automatique.

Seules les variables modifiées du front matter sont réécrites : le reste, commentaires compris, est conservé.

:::warning
Les modifications faites à une page ouverte dans un autre éditeur ne sont pas rechargées : rouvrez la page pour les voir.
:::

## Front matter

L'onglet **Front matter** présente les variables de la page sous forme de formulaire :

![L'onglet Front matter, à côté de l'éditeur Markdown](/images/screenshots/frontmatter.png "Onglet Front matter")

- **Titre**, **Description**, **Date** et **Brouillon** sont toujours affichés ; les champs vides ne sont pas écrits dans le fichier ;
- les dates (date, date de mise à jour, planification…) se choisissent avec le sélecteur de date du système ; **Avec l'heure** ajoute l'heure (`2026-12-01 10:30:00`) ;
- les **taxonomies** du site (par ex. les tags) sont des listes de termes : saisissez un terme puis `Entrée` ou `,` pour l'ajouter, `×` pour le retirer ;
- **Ajouter une variable** ajoute une autre variable de Cecil : publiée, planification, exclue des listes, mise à jour, menus, poids, template, chemin, slug, alias, redirection, formats de sortie, langue, référence de traduction… ;
- **Autres variables (YAML)** contient les autres variables, en YAML (par ex. `author: Jane`).

Le front matter est vérifié comme le fait Cecil, pendant la saisie, avec les messages à côté des champs. Selon l'option `pages.validation` du site (voir [Configuration](configuration.md#avance)), une page invalide ne peut pas être enregistrée (`error`, par défaut, et `strict`), ou est enregistrée avec un avertissement (`warning`).

Si le front matter n'est pas en YAML, ou ne peut pas être lu, tout le fichier est édité comme du texte.

### Schéma de pages

<span class="tag">Pro</span> Si le site définit un schéma de ses pages (dans l'écran [Configuration › Schémas](configuration.md#schemas)), ses variables sont aussi présentées comme des champs de formulaire, avec leur type (texte, liste de valeurs, nombre, interrupteur, date, liste…), leur valeur par défaut et un badge **Requis** : les variables communes sous **Variables du site**, celles de la section sous **Variables de « section »**.

Une variable soumise à une condition (la règle `when` du schéma) n'apparaît que lorsqu'elle s'applique, par ex. les champs d'un bloc choisis selon son type ; sinon, elle n'est pas enregistrée.

Dans la version gratuite, ces variables restent dans **Autres variables (YAML)**, et sont toujours vérifiées ; en [mode Rédaction](writing-mode.md), le formulaire est gratuit.

En mode Gestion, **Modifier le schéma** ouvre le schéma de la page (ou de sa section) dans l'écran Schémas. **Créer le formulaire de ces variables…** ajoute les autres variables de la page au schéma de la page ou de sa section, puis l'ouvre dans l'écran Schémas.

## Relecture

Le rédacteur demande une relecture de la page qu'il écrit : **Plus d'actions** › **Demander une relecture**, dans la barre de l'éditeur. Le champ **À relire** du front matter s'ouvre : écrivez si vous le souhaitez une note pour le relecteur (*Vérifier les chiffres*), puis enregistrez la page.

Le relecteur retrouve les pages à relire à la loupe de l'arborescence (la note en infobulle), au filtre **Pages à relire seulement** du menu **Filtres et tri**, ou au filtre **À relire** de l'[accueil du rédacteur](writing-mode.md). Une fois la page relue, **Plus d'actions** › **Marquer comme relue**, puis enregistrez.

La demande est écrite dans le front matter de la page (`review: true`, ou `review:` suivi de la note) : elle est partagée avec le site, par [Git](git.md) par exemple, et Cecil l'ignore. Une page reste à relire jusqu'à ce qu'elle soit marquée comme relue, quel que soit son statut : la publier ne met pas fin à la relecture. La relecture est gratuite, dans les deux modes ; toute personne qui ouvre le site peut relire une page.

## Plan

L'onglet **Plan** liste les titres de la page et met en évidence celui en cours : cliquez sur un titre pour vous y rendre.

## Historique

L'onglet **Historique** liste les versions de la page dans l'historique [Git](git.md) du site, les plus récentes d'abord (description, date et auteur), y compris d'avant son déplacement.

Cliquez sur une version pour la comparer au fichier actuel, à la place de l'éditeur (les parties identiques sont repliées) ; `Échap` ferme la comparaison. **Restaurer cette version** remet son texte et son front matter dans l'éditeur, sans enregistrer : enregistrez la page pour la garder.

L'historique demande un site dans un dépôt Git, et s'arrête à la copie du dépôt faite sur cet ordinateur quand le site a été [ouvert depuis un dépôt](git.md#ouvrir-un-site-depuis-un-depot-git).

## Panneau de droite

Le panneau de droite se masque ou s'affiche avec le bouton à la fin de la barre de l'éditeur. Quand la fenêtre est étroite, il s'ouvre par-dessus l'éditeur.

## Images

Pour ajouter une image à une page :

- **déposez**-la sur l'éditeur ;
- **collez**-la ;
- ou cliquez sur **Insérer une image** dans la barre d'outils : choisissez une image du site (dans `assets/` et `static/`), **Importer…** un ou plusieurs fichiers, ou insérez-en une **Par son URL**.

![La boîte de dialogue Insérer une image, avec les images du site](/images/screenshots/images.png "Boîte de dialogue Insérer une image")

Les images importées sont copiées dans le dossier `assets/images/` du site, avec un nom converti en slug, et insérées sous la forme `![alt](/images/nom.jpg)`. Une image déjà importée est réutilisée, pas copiée à nouveau.

Formats acceptés : AVIF, GIF, JPEG, PNG, SVG et WebP, jusqu'à 12 Mo.

:::tip
Les images et les fichiers du site se gèrent aussi dans la section [Médias](#medias).
:::

## Médias

La section **Médias** d'un site (`Ctrl/⌘+3`) liste ses médias, en 2 onglets :

- **Images** : les images de `assets/` et `static/` (tous deux sont servis à la racine du site, leurs dossiers sont donc fusionnés) ;
- **Fichiers** : les autres fichiers de `static/` (PDF, documents…).

Chaque onglet s'ouvre sur le dossier où vont les nouveaux médias : `assets/images/` et `static/` par défaut, ou les dossiers fixés par le [profil du site](writing-mode.md#le-profil-du-site). Parcourez les dossiers, cherchez dans tous les dossiers, et affichez les médias en aperçu ou en liste.

Pour ajouter des médias, **déposez** des fichiers sur l'écran, ou cliquez sur **Importer des images…** / **Importer des fichiers…** (jusqu'à 12 Mo par fichier) : ils sont copiés dans le dossier affiché s'il se trouve dans le dossier du profil, sinon dans le dossier du profil lui-même.

Sélectionnez un média pour voir son **Adresse sur le site**, les pages qui l'utilisent (cliquez sur l'une d'elles pour l'ouvrir), et **Copier le Markdown** pour l'insérer dans une page. **Mettre à la corbeille** vous prévient d'abord si des pages l'utilisent.

En [mode Rédaction](writing-mode.md), la section Médias ne montre que les dossiers du profil.

---
title: Configuration
description: Éditez la configuration d'un site avec un formulaire, ou en YAML, vérifiée comme Cecil la charge.
---
# Configuration

La section **Configuration** d'un site (`Ctrl/⌘+6`) a trois écrans, choisis en haut de la section : **Site** édite le fichier de configuration de Cecil (`cecil.yml`), en 3 onglets : **Général**, **Avancé** et **YAML** ; **Schémas**, en mode Gestion, édite les [schémas des pages](#schemas) ; **Rédaction** édite le [profil du site](#redaction) pour ses rédacteurs (`.cecil-desktop.yml`). Quitter un écran avec des modifications non enregistrées demande confirmation.

Seules les entrées modifiées sont réécrites : les commentaires et le reste du fichier sont conservés. Un champ vide garde la valeur par défaut de Cecil, affichée en indication.

## Général

![Le formulaire de configuration d'un site](/images/screenshots/config.png "Formulaire de configuration")

La table des matières, à droite, mène à chaque groupe d'options :

- **Site** : titre, baseline, URL de base, URL absolues, description, auteur, **Image du site** (l'image par défaut des partages : Open Graph, cartes des réseaux sociaux ; chemin d'un asset ou URL), et **Thème(s)**, séparés par des virgules, dans l'ordre de priorité ;
- **Réseaux sociaux** : l'URL de chaque profil (qui ajoute un lien `rel="me"`) et son compte : le compte du site sur Twitter/X, le `fediverse:creator` sur Mastodon, l'ID du profil sur Facebook, le nom d'utilisateur sur les autres ; utilisés par les métadonnées des pages ;
- **Langues** : la langue principale (et si ses pages sont aussi préfixées, par ex. `/fr/…`), et les autres langues, avec leur code, nom et locale ;
- **Par langue**, quand le site a plusieurs langues : le titre, la baseline, la description, l'auteur, le format des dates et les menus de chaque langue (un champ vide reprend la valeur du site) ;
- **Taxonomies** : leurs noms au pluriel et au singulier (`disabled` pour en désactiver une) ;
- **Menus** : les entrées ajoutées aux pages qui ont une variable `menu` dans leur front matter ;
- **Dates** : leur format et le fuseau horaire ;
- **Listes de pages** : leur tri (date, mise à jour, titre ou poids), leur ordre et leur pagination.

## Avancé

Les options du build : les valeurs par défaut de Cecil conviennent à la plupart des sites.

- **Pages** : le chemin des pages suivantes d'une liste, et le **Contrôle du front matter** (`pages.validation`) : `error` (une page invalide est ignorée), `warning` (la page est conservée, avec un avertissement), `strict` (le build échoue) ou désactivé ;
- **Métadonnées** : les balises du `<head>` ajoutées par Cecil (référencement, partages sur les réseaux sociaux) : séparateur du titre, directives des robots, titre de la page seul, les balises incluses (liens précédent / suivant, image, Open Graph, Twitter/X Card, Mastodon, Dublin Core), les sections des articles, le favicon, et les **Données structurées (JSON-LD)** avec le type des articles et l'éditeur du site ;
- **Assets** : empreinte dans le nom des fichiers, minification du CSS et du JavaScript, sortie Sass, qualité et optimisation des images ;
- **Optimisation** des fichiers générés (HTML, CSS, JavaScript, images) ;
- **Cache et sortie** : le cache, et les dossiers du cache et de sortie.

## Schémas

En mode Gestion, l'écran **Schémas** édite les schémas du front matter des pages (`pages.schema`), qui décrivent leurs variables : le [formulaire des pages](content.md#schema-de-pages) en est fait, et Cecil vérifie les pages avec.

À gauche, les clés : **Toutes les pages**, les **Sections** et les **Pages** qui ont leur propre schéma ; « aucun » marque celles qui n'en ont pas encore, « thème » celles dont les champs viennent seulement d'un thème. **Nouveau schéma** en crée un pour une page ou une section. Les champs d'une section ou d'une page remplacent ceux de toutes les pages. Un nouveau schéma est enregistré dans le dossier `schemas/` du site (un fichier par clé, `_all.yml` pour toutes les pages), ou dans `pages.schema` de la configuration si le site y garde déjà ses schémas.

<span class="tag">Pro</span> L'onglet **Formulaire** présente les champs du schéma en arbre : les champs d'un groupe, ou des éléments d'une liste de groupes, sont imbriqués et repliables ; faites glisser un champ par sa poignée pour le déplacer, et **Ajouter un champ** en ajoute un. Choisissez un champ pour modifier son nom, son type, s'il est **Requis**, son **Libellé** et son **Aide** (affichés dans le formulaire des pages), son format, sa **Valeur par défaut**, ses **Valeurs permises**, son minimum et son maximum, son **Motif** et sa **Condition** (le champ n'est permis que si d'autres variables ont certaines valeurs). Seuls les champs modifiés sont réécrits, et les messages de Cecil s'affichent sur le champ en cause.

Les champs apportés par les thèmes du site sont listés sous l'arbre, avec leur thème : choisissez-en un pour voir ses règles. **Redéfinir dans le site** le copie, avec toutes ses règles, dans le schéma du site pour le modifier.

L'onglet **YAML** édite le schéma en texte ; dans la version gratuite, c'est le seul.

**Enregistrer le schéma** (`Ctrl/⌘+S`) le vérifie comme Cecil avant de l'écrire, puis vérifie les pages : celles qui ne respectent plus le schéma sont listées, et s'ouvrent dans l'éditeur pour être corrigées (elles ne sont pas modifiées). Le contrôle du front matter des pages (`pages.validation`) se règle dans l'onglet [Avancé](#avance) de l'écran Site.

## Rédaction

L'écran **Rédaction** décrit ce que peuvent faire les rédacteurs du site en [mode Rédaction](writing-mode.md) : si le site s'ouvre en mode Rédaction pour tout le monde, son responsable, les sections modifiables, les droits sur les pages, les dossiers des médias et les cibles de publication partagées. Il est enregistré dans `.cecil-desktop.yml`, à la racine du site (pas dans `cecil.yml`) : versionnez-le avec le site pour que les rédacteurs le reçoivent ; il ne contient aucun jeton.

## YAML

L'onglet **YAML** édite tout le fichier, pour les options qui ne sont pas dans le formulaire (les schémas des pages ont leur [écran](#schemas)). **Vérifier** le contrôle sans l'enregistrer.

## Enregistrer

Quand quelque chose a changé, une barre affiche **Modifications non enregistrées**, avec **Annuler les modifications** et **Enregistrer** (`Ctrl/⌘+S`).

Avant d'écrire le fichier, la configuration est vérifiée avec le schéma de Cecil : si elle est invalide, ou utilise des options dépréciées, elle n'est pas enregistrée, et **Aller à la ligne …** ouvre le YAML à la ligne en cause. Un onglet avec des erreurs affiche leur nombre. Une erreur est affichée sur son champ, ou sur sa ligne (une entrée d'un menu, une taxonomie, un réseau social).

:::info
Les options sont documentées dans la [documentation de la configuration de Cecil](https://cecil.app/documentation/configuration/).
:::

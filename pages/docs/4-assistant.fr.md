---
title: Assistant IA
description: "L'assistant IA de l'éditeur de pages : corriger, reformuler, écrire, discuter de la page, proposer le titre ou la description, avec votre clé ou un modèle local. Ce qui est envoyé, et à qui."
---
# Assistant IA

L'**assistant IA** aide à écrire dans l'éditeur de pages : corriger un passage, le reformuler, le raccourcir, changer son ton, le traduire, écrire un paragraphe à partir d'une consigne, discuter de la page, proposer son titre, sa description, ses termes ou le texte alternatif d'une image.

Vous gardez le dernier mot : rien de ce que propose l'assistant n'est écrit sans être vu et accepté, et rien n'est enregistré sans vous. Une proposition acceptée est une modification comme une autre : `Ctrl/⌘+Z` l'annule, et la page s'enregistre comme d'habitude.

:::info
L'assistant fait partie de [Cecil Desktop Pro](pro.md), sur les sites Pro, quel que soit le modèle (un modèle local compris). Pendant la bêta, il est disponible sans licence.
:::

## Configurer l'assistant

L'assistant utilise **votre propre compte** chez un fournisseur de modèles, ou un **modèle installé sur votre ordinateur** : Cecil Desktop ne passe par aucun service intermédiaire.

1. Dans **Préférences › Comptes**, ajoutez un compte :
   - **Anthropic** (Claude) : une clé d'API, créée dans la [console Anthropic](https://console.anthropic.com) ;
   - **API compatible OpenAI** : l'adresse de l'API et, si besoin, une clé. Pour OpenAI (`https://api.openai.com/v1`), Mistral (`https://api.mistral.ai/v1`), ou un serveur sur votre ordinateur : [Ollama](https://ollama.com) (`http://localhost:11434/v1`), [LM Studio](https://lmstudio.ai) (`http://localhost:1234/v1`).

   Le compte est vérifié en listant ses modèles. La clé est chiffrée avec le trousseau du système.
2. Dans **Préférences › Assistant IA**, choisissez le **compte** et le **modèle**, puis acceptez l'envoi du texte des pages à ce fournisseur (une fois par fournisseur ; rien à accepter pour un modèle local).

Sans compte ou sans modèle choisi, la première demande ouvre ces préférences.

## Retravailler un passage

Sélectionnez un passage (sans sélection : le paragraphe du curseur), puis choisissez une action dans le menu **Assistant** (✨) de la barre de mise en forme, ou dans le sous-menu **Assistant** du clic droit :

- **Corriger** : orthographe, grammaire et ponctuation, sans rien changer d'autre ;
- **Reformuler**, **Raccourcir**, **Développer** ;
- **Changer le ton** : plus soutenu, plus chaleureux, plus simple, plus professionnel ;
- **Traduire en…** : les autres langues du site ;
- **Appliquer le guide**, quand le site a un [guide de rédaction](#guide-de-redaction) : sur la sélection, ou sur toute la page.

La réponse s'écrit sous le passage, en comparaison avec le texte actuel. Pendant ce temps, la page n'est pas modifiée.

| Action | Effet |
|--------|-------|
| **Accepter** (`Ctrl/⌘+Entrée`) | Remplace le passage par la proposition. |
| **Rejeter** (`Échap`) | Ferme la proposition, sans rien changer. |
| **Arrêter** (`Échap` pendant la réponse) | Arrête la réponse, en gardant ce qui est arrivé. |

## Donner une consigne

`Ctrl/⌘+J` dans l'éditeur, **Consigne…** dans le menu **Assistant**, ou **Affichage › Consigne à l'assistant…** : écrivez ce que vous voulez (« écris une introduction », « transforme en liste », « ajoute un exemple »), puis `Entrée`.

La consigne s'applique à la sélection, ou s'écrit au curseur sans sélection. La proposition s'accepte ou se rejette comme une action.

:::tip
Dans l'éditeur, `Ctrl/⌘+J` donne une consigne à l'assistant ; ailleurs, il affiche ou masque le panneau Sortie.
:::

## Discuter de la page

L'onglet **Assistant** (✨) du panneau de droite, ou **Discuter de la page** dans le menu **Assistant**, ouvre une conversation sur la page : demandez un avis, des idées, une relecture, un titre ou un paragraphe. L'assistant lit la page telle qu'elle est dans l'éditeur, modifications non enregistrées comprises ; le passage sélectionné accompagne votre message.

- **Insérer** place la réponse à la place de la sélection de l'éditeur, ou au curseur. Pour n'insérer qu'une partie de la réponse, sélectionnez-la d'abord dans le panneau.
- **Copier** copie la réponse.
- La conversation est propre à la page, et oubliée quand vous en ouvrez une autre.

## Proposer le front matter

Le bouton ✨ à côté d'un champ du front matter propose sa valeur :

- le **titre** et la **description** de la page, à partir de son contenu ;
- les **termes** d'un vocabulaire (tags, catégories…), choisis parmi ceux que le site utilise déjà ;
- le **texte alternatif** (`alt`) d'une image d'un groupe : l'image elle-même est envoyée au modèle (JPEG, PNG, GIF ou WebP), qui doit savoir lire les images.

La proposition s'affiche sous le champ : **Utiliser** la place dans le champ, **Autre proposition** en demande une autre, ✕ l'ignore.

## Guide de rédaction

Le **guide de rédaction** donne les règles du site à quiconque y écrit, l'assistant compris : public, ton, tutoiement ou vouvoiement, vocabulaire, typographie, conventions. L'assistant le suit dans toutes ses réponses, et ses règles l'emportent sur ses habitudes.

C'est un fichier Markdown du site, `.cecil-desktop/writing-guide.md`, versionné avec lui : committez-le pour le partager avec tous ceux qui écrivent. Son chemin peut être changé dans le [profil du site](writing-mode.md#le-profil-du-site) (`assistant.guide`).

En mode Gestion, rédigez-le dans **Configuration › Rédaction**, section **Guide de rédaction** :

- **Partir du modèle** : les rubriques à remplir ;
- **Proposer un guide** : l'assistant le rédige à partir des pages récentes du site ; relisez-le avant d'enregistrer.

Un guide de plus de 20 000 caractères est signalé : il est envoyé avec chaque demande. Les rédacteurs le lisent depuis l'onglet **Assistant** (📖 **Guide du site**).

## Ce qui est envoyé, et à qui

Une demande part **directement de votre ordinateur vers le fournisseur du compte choisi** (Anthropic, OpenAI, Mistral…), avec votre clé, sans passer par un serveur de Cecil Desktop. Elle contient :

- le titre, la description et les langues du site, et son guide de rédaction ;
- le texte de la page ouverte, tel qu'il est dans l'éditeur (sans son front matter) ;
- le passage, la consigne ou les messages de la conversation ;
- pour le texte alternatif d'une image, l'image ; pour les termes, ceux du vocabulaire.

Rien n'est envoyé avant que vous ne demandiez quelque chose, et seulement au fournisseur du compte choisi : voir sa politique de confidentialité, par ex. celle d'[Anthropic](https://www.anthropic.com/legal/privacy). Avec un **modèle local** (Ollama, LM Studio), rien ne quitte votre ordinateur.

## Désactiver l'assistant pour un site

Pour un site dont le contenu ne doit pas quitter l'ordinateur, décochez **Autoriser l'assistant IA sur ce site** dans **Configuration › Rédaction** (`assistant.enabled: false` dans le profil du site, `.cecil-desktop.yml`). L'assistant est alors absent de ce site, pour tous ceux qui l'ouvrent avec le profil.

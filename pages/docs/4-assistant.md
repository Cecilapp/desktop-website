---
title: AI assistant
description: "The AI assistant of the page editor: correct, rephrase, write, discuss the page, propose its title or description, with your own key or a local model. What is sent, and to whom."
---
# AI assistant

The **AI assistant** helps you write in the page editor: correct a passage, rephrase it, shorten it, change its tone, translate it, write a paragraph from an instruction, discuss the page, propose its title, its description, its terms or the alternative text of an image.

You have the final say: nothing the assistant proposes is written without being seen and accepted, and nothing is saved without you. An accepted proposal is an edit like any other: `Ctrl/⌘+Z` undoes it, and the page is saved as usual.

:::info
The assistant is part of [Cecil Desktop Pro](pro.md), on the Pro sites, whatever the model (a local model included). During the beta, it is available without a license.
:::

## Set up the assistant

The assistant uses **your own account** with a model provider, or a **model installed on your computer**: Cecil Desktop goes through no intermediate service.

1. In **Preferences › Accounts**, add an account:
   - **Anthropic** (Claude): an API key, created in the [Anthropic console](https://console.anthropic.com);
   - **OpenAI-compatible API**: the address of the API and, if needed, a key. For OpenAI (`https://api.openai.com/v1`), Mistral (`https://api.mistral.ai/v1`), or a server on your computer: [Ollama](https://ollama.com) (`http://localhost:11434/v1`), [LM Studio](https://lmstudio.ai) (`http://localhost:1234/v1`).

   The account is checked by listing its models. The key is encrypted with the system keychain.
2. In **Preferences › AI assistant**, choose the **account** and the **model**, then agree to send the text of the pages to this provider (once per provider; nothing to agree to for a local model).

Without an account or a chosen model, the first request opens these preferences.

## Rework a passage

Select a passage (without a selection: the paragraph of the cursor), then choose an action in the **Assistant** menu (✨) of the formatting bar, or in the **Assistant** submenu of the right-click menu:

- **Correct**: spelling, grammar and punctuation, changing nothing else;
- **Rephrase**, **Shorten**, **Expand**;
- **Change the tone**: more formal, warmer, simpler, more professional;
- **Translate into…**: the other languages of the site;
- **Apply the guide**, when the site has a [writing guide](#writing-guide): on the selection, or on the whole page.

The answer is written under the passage, compared with the current text. Meanwhile, the page is not changed.

| Action | Effect |
|--------|--------|
| **Accept** (`Ctrl/⌘+Enter`) | Replaces the passage with the proposal. |
| **Reject** (`Esc`) | Closes the proposal, changing nothing. |
| **Stop** (`Esc` during the answer) | Stops the answer, keeping what arrived. |

## Give an instruction

`Ctrl/⌘+J` in the editor, **Instruction…** in the **Assistant** menu, or **View › Instruction to the assistant…**: write what you want ("write an introduction", "turn into a list", "add an example"), then `Enter`.

The instruction applies to the selection, or is written at the cursor without a selection. The proposal is accepted or rejected like an action.

:::tip
In the editor, `Ctrl/⌘+J` gives an instruction to the assistant; elsewhere, it shows or hides the Output panel.
:::

## Discuss the page

The **Assistant** tab (✨) of the right pane, or **Discuss the page** in the **Assistant** menu, opens a conversation about the page: ask for an opinion, ideas, a review, a title or a paragraph. The assistant reads the page as it is in the editor, unsaved changes included; the selected passage goes with your message.

- **Insert** puts the answer in place of the selection of the editor, or at the cursor. To insert only part of the answer, select it in the pane first.
- **Copy** copies the answer.
- The conversation belongs to the page, and is forgotten when you open another one.

## Propose the front matter

The ✨ button beside a field of the front matter proposes its value:

- the **title** and the **description** of the page, from its content;
- the **terms** of a vocabulary (tags, categories…), chosen among those the site already uses;
- the **alternative text** (`alt`) of an image of a group: the image itself is sent to the model (JPEG, PNG, GIF or WebP), which must be able to read images.

The proposal shows under the field: **Use** puts it in the field, **Another proposal** asks for another one, ✕ dismisses it.

## Writing guide

The **writing guide** gives the rules of the site to anyone who writes in it, the assistant included: audience, tone, form of address, vocabulary, typography, conventions. The assistant follows it in all its answers, and its rules win over its habits.

It is a Markdown file of the site, `.cecil-desktop/writing-guide.md`, versioned with it: commit it to share it with everyone who writes. Its path can be changed in the [profile of the site](writing-mode.md#the-profile-of-the-site) (`assistant.guide`).

In Management mode, write it in **Configuration › Writing**, section **Writing guide**:

- **Start from the template**: the headings to fill in;
- **Propose a guide**: the assistant writes it from the recent pages of the site; read it before saving.

A guide over 20,000 characters is flagged: it is sent with each request. Writers read it from the **Assistant** tab (📖 **Site guide**).

## What is sent, and to whom

A request goes **straight from your computer to the provider of the chosen account** (Anthropic, OpenAI, Mistral…), with your key, without going through a Cecil Desktop server. It holds:

- the title, the description and the languages of the site, and its writing guide;
- the text of the open page, as it is in the editor (without its front matter);
- the passage, the instruction or the messages of the conversation;
- for the alternative text of an image, the image; for terms, those of the vocabulary.

Nothing is sent before you ask for something, and only to the provider of the chosen account: see its privacy policy, e.g. [Anthropic's](https://www.anthropic.com/legal/privacy). With a **local model** (Ollama, LM Studio), nothing leaves your computer.

## Turn the assistant off for a site

For a site whose content must not leave the computer, untick **Allow the AI assistant on this site** in **Configuration › Writing** (`assistant.enabled: false` in the profile of the site, `.cecil-desktop.yml`). The assistant is then absent from this site, for everyone who opens it with the profile.

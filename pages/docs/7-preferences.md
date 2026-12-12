---
title: Preferences
description: Language and theme of the app, builds and preview, editor, updates, hosting accounts and AI assistant.
---
# Preferences

**Preferences** (`Ctrl/⌘+,`, or **File › Preferences**) open in their own window. There is no save button: changes apply immediately.

![The General preferences: language, theme and startup](/images/screenshots/preferences.png "General preferences")

## General

| Option | Description |
|--------|-------------|
| **Language** | The language of the app: the language of the system (the default, English if it is neither English nor French), English or Français. |
| **Theme** | System (the default), Light or Dark. |
| **Reopen the last site at startup** | Otherwise, the app opens on the list of sites. |

## Accounts

The hosting accounts used to publish your sites: see [Publishing](publishing/index.md#accounts). The accounts of the AI assistant (Anthropic, OpenAI-compatible API): see [AI assistant](assistant.md).

## Builds and preview

| Option | Description |
|--------|-------------|
| **Notify when builds finish** | A system notification when a build finishes or fails. |
| **Open the browser when the preview is ready** | For the sites never previewed: then, each site keeps its own [preview option](build-preview-diagnosis.md#preview-options). |
| **Lines shown by default in the build output** | All, steps and issues, warnings and errors, or errors only. |

## Editor

| Option | Description |
|--------|-------------|
| **Word wrap** | Wraps the long lines of the Markdown editor. |
| **Text size (px)** | From 10 to 24 (13 by default). |
| **External editor** | The application that opens the pages (**Open in external editor**): **Choose…** it, or **Reset** to use the default application of the system for the file type. |

## Updates

Shows the versions of Cecil Desktop, of Cecil and of PHP, embedded in the app, and **Check for Updates**.

On Windows, Cecil Desktop downloads its updates when it starts. When one is ready, the status bar shows **Update … ready**: click it to restart and install it, or it will be installed when you quit the app. Each update embeds the latest version of Cecil.

The copy of the [Microsoft Store](getting-started.md#from-the-microsoft-store) is updated by the Store: **Check for Updates** is not available there.

On macOS, automatic updates are not available yet: download the new version from the [website](/#download), and install it over the previous one.

## AI assistant

The account and the model of the assistant of the page editor, and your agreement to send the text of the pages to their provider: see [AI assistant](assistant.md).

## License

Your license of Cecil Desktop Pro: see [Cecil Desktop Pro](pro.md).

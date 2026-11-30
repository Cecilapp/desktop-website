---
title: Configuration
description: Edit the configuration of a site through a form, or in YAML, checked like Cecil loads it.
---
# Configuration

The **Configuration** section of a site (`Ctrl/⌘+6`) has two screens, one per file, chosen at its top: **Site** edits the configuration file of Cecil (`cecil.yml`), in 3 tabs: **Form**, **Advanced** and **YAML**; **Writing** edits the [profile of the site](#writing) for its writers (`.cecil-desktop.yml`). Leaving a screen with unsaved changes asks first.

Only the changed entries are rewritten: the comments and the rest of the file are kept. An empty field keeps the default value of Cecil, shown as its placeholder.

## Form

![The Configuration form of a site](/images/screenshots/config.png "Configuration form")

The table of contents, on the right, goes to each group of options:

- **Site**: title, baseline, base URL, absolute URLs, description, author, **Site image** (the default image of shares: Open Graph, cards of social networks, a path of an asset or a URL), and **Theme(s)**, separated by commas, in order of priority;
- **Social networks**: the URL of each profile (which adds a `rel="me"` link) and its account: the site account on Twitter/X, the `fediverse:creator` on Mastodon, the profile ID on Facebook, the username on the others; used by the meta tags of the pages;
- **Languages**: the main language (and whether its pages are prefixed too, e.g. `/en/…`), and the other languages, with their code, name and locale;
- **By language**, when the site has several languages: the title, baseline, description, author, date format and menus of each language (an empty field uses the value of the site);
- **Taxonomies**: their plural and singular names (`disabled` to disable one);
- **Menus**: entries added to the pages that have a `menu` variable in their front matter;
- **Dates**: their format and time zone;
- **Page lists**: their sorting (date, updated, title or weight), order and pagination.

## Advanced

The build options: the default values of Cecil suit most sites.

- **Pages**: the path of the next pages of a list, and the **Front matter check** (`pages.validation`): `error` (an invalid page is skipped), `warning` (the page is kept, with a warning), `strict` (the build fails) or disabled;
- **Meta tags**: the tags of the `<head>` added by Cecil (search engines, sharing on social networks): title divider, robots directives, page title only, the tags included (previous / next links, image, Open Graph, Twitter/X Card, Mastodon, Dublin Core), the sections of the articles, the favicon, and the **Structured data (JSON-LD)** with the type of the articles and the publisher of the site;
- **Assets**: fingerprint in the file names, minification of CSS and JavaScript, Sass output, quality and optimization of the images;
- **Optimization** of the generated files (HTML, CSS, JavaScript, images);
- **Cache and output**: the cache, and the cache and output folders.

## Writing

The **Writing** screen describes what the writers of the site can do in [Writing mode](writing-mode.md): whether the site opens in Writing mode for everyone, its manager, the editable sections, the rights on the pages, the folders of the media and the shared publishing targets. It is saved in `.cecil-desktop.yml`, at the root of the site (not in `cecil.yml`): version it with the site so that the writers get it; it holds no token.

## YAML

The **YAML** tab edits the whole file, for the options that are not in the form (e.g. `pages.schema`). **Check** checks it without saving.

## Save

When something has changed, a bar shows **Unsaved changes**, with **Discard changes** and **Save** (`Ctrl/⌘+S`).

Before writing the file, the configuration is checked against the schema of Cecil: if it is invalid, or uses deprecated options, it is not saved, and **Go to line …** opens the YAML at the faulty line. A tab with errors shows their number. An error is shown on its field, or on its row (an entry of a menu, a taxonomy, a social network).

:::info
The options are documented in the [configuration documentation of Cecil](https://cecil.app/documentation/configuration/).
:::

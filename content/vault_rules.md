---
title: Site Rules
aliases:
  - Vault rules
  - style
  - Site Rules and Vault System
created: 2026-03-17
modified: 2026-11-26
unlisted: false
tags: []
publish: true
id: kk3hvayboqh3zi7m5o0w2e7lg850wo
description: vault rules, sorting system, naming rules, creating rules
---

# Site Rules

- [ ] I need an automatic way to create aliases for those unique IDs

> [!NOTE] Alternative titles
> - Vault System
> - My general vault system
> - Linting rules
> - how to format
> - style
> - how i write
> - lexigon
> - vibe check
> - Deanste Dean dialect

> this vault is written as a legacy of mine(?),
> therefore it should be future-proof.

# To integrate

## 1. Creation System

(adapted [from the Princes work ethic](https://youtu.be/ECGcTM_gk4s))
- become a finisher
- make art everyday
- it doesnt have to be perfect, rough drafts are fine, fix it later (or never)
- sleep quality is absolute
- vault mentality (record everything, store it)
- design workflows that remain useful and understandable decades from now

## 2. Format and Compatibility

- Always use open formats (pandoc?)
- Prefer `.odt` over `.docx`
- Maintain forward-compatible formats to avoid vendor lock-in
- Keep metadata in human-readable form

## 3. System Philosophy

- System should be self-reinforcing/defending
- Minimize unneeded maintenance; vault should maintain itself wherever possible
- Structure for scalability: multiple projects, multiple contributors, long-term reference

## 4. Reviews and Automation

- Schedule monthly and yearly reviews for both content and structure
- [ ] Automate repetitive tasks;
	- [ ] spellcheck
	- [ ] tag or category validation
	- [ ] unresolved link notifications
- [ ] Include script to check for broken links and missing metadata
- enjoy the doing, dont make it a burden

**Pruning**
- (bi?)monthly review, yearly meta-review
- Preserves a fractal web of thought for analysis and historical reference?

**Random Note Exploration**
- Graph view exploration to find related notes
- Reconnect older ideas to current projects
- Opportunity for maintenance;
	- style, metadata, internal links, and other shit

## 5. Structure and Publishing Rules

**Publishing rules;**
	- `publish: true` -> accessible in site

**Folder Structure**

PARA kinda maps onto my folders almost exactly.

- [00-raw](<./00-raw/index.md>)
	- Raw Folder (hidden) unprofessional stuff, work folder, experiments
	- 00-raw = my work folder
	- [00-raw/00_00-archive](<./00-raw/00_00-archive/index.md>) Reference Folder (essays, articles, wiki pages)
		- 00_00-archive = reference
		- clippings from the internet + internal (old notes i probably will not be touching again)
		- raw, unedited, smth to mine
		- [00-raw/00_00-archive/internal](<./00-raw/00_00-archive/internal/index.md>)
			- personal archived notes
			- dump for things i probb dont need anymore
	- [00-raw/notes](<./00-raw/notes/index.md>)
		- notes = actual notes, stage is type, not folders
		- no type = process, book and school notes
		- fleeting = half thoughts
		- atomic permanent zettel = only stuff that passed the test
	- [00-raw/MOC](<./00-raw/MOC/index.md>)
		- MOC = map of content, my index folders
		- a moc is a map of content, is a navigation folder that links to notes of that type.
- [01-garden_of_learning](<./01-garden_of_learning/index.md>)
	- 01-garden_of_learning = projects/areas
	- active stuff, the emojis (🌱🌿🪴✅) already show how grown it is
- [02-digital_garden](<./02-digital_garden/index.md>)
	- 02-digital_garden = resources
	- lists for (books, games, manga, sites)
- `static_files`
	- Admin Folder images, audio, template, PDFs, etc.
- Always use underscores `_` for spaces in filenames
- Include index.md in each folder for context and information. (its the folder note)

## 6. Vault Philosophy

- A folder of files. A vault. A portfolio. A digital garden. A memex.
- Jhony Decibel naming scheme + evergreen/digital garden + memex-style vault
- Public site contains polished work; [00-raw](<./00-raw/index.md>) contains drafts and experimental notes
- Aligns with [file over app](https://stephango.com/file-over-app) and [Manifesto - Preserving Content on the Web](<./00-raw/00_00-archive/This_Page_is_Designed_to_Last_A_Manifesto_for_Preserving_Content_on_the_Web.md>).
- Use consistent naming and metadata for search-ability and discoverability. (proper YAML data, good tags, etc)

# 7. Folder Structure / Sorting System

### 7.1 Core Rules

- Use a single vault to centralize content
- Reduce folder complexity to simplify navigation and maintainability
- [ ] Migrate external content locally or at least link it
- [ ] when linking an external thing, use an archived version
- written in markdown and sometimes embedded html. (html mostly for foldable stuff)
- Heavy use of internal links for interconnectivity (I dont really do this) [Link as much as possible, circular linking/references are ok](<./00-raw/notes/link_as_much_as_possible_circular_linking_references_are_ok.md>)

### 7.2 Links and Metadata

- Use [Web Clipper](https://stephango.com/obsidian-web-clipper) for importing webpages.
- Include date created, date modified, title for all notes
- `modified: {{date}}` to track edits
- end of note footers, always `##`, only these two:
	- `## Related` → links to my own notes
	- `## References` → outside sources, urls, and archive/clippings
	- not "see also", "sources", "inspiration" etc.
- comments next to a link explain why its linked, not what the note is
	- what a note is goes in its title/description

## 8. Publishing to Web

see; [Colophon](<./colophon.md>)

## 9. Fallback stuff

- follow the [Backup rule](<./00-raw/notes/backup_rule.md>)
- [ ] Local + external USB backup via BORG BACKUP
- [ ] Local USB backup via BORG BACKUP
- [ ] Include versioning and 256-hash to confirm vault integrity to future-proof against edits, deletions, or censoring.

## 10. Writing Style

> this is just how i write, not how anyone should write.
> mostly so i know what my own thing is, and so i can notice when i drift from it or when smth doesnt sound like me.

**Spelling**
- mostly lowercase, "i" too, caps show up whenever they feel like it
- no apostrophes (im, dont, cant, its), never bothered
- use symbols instead of words

**Vibe**
- blunt, honest, no polite filler
- polite society is not important in my notes, maybe a bit politer in public ones?

**Habits (idealistic)**
- sources and inspiration go at the end
- link in sentences
- content matters more than how it looks (see [Colophon](<./colophon.md>))

## Related

- [Note-taking MOC](<./00-raw/MOC/note_taking_moc.md>)
- [My lifesycle of notes](<./00-raw/notes/my_lifesycle_of_notes.md>)
- [Atomic permanent zettel](<./00-raw/notes/atomic_permanent_zettel.md>)
- [Dont be wikipedia](<./00-raw/notes/recreating_public_knowledge_is_inefficient.md>)
- [Dont be a hoarder](<./00-raw/notes/collecting_stuff_is_not_the_same_as_learning_it.md>)
- [Guide for future blog](<./00-raw/notes/guide_for_future_blog_i_havnt_even_written_yet.md>)
- [Colophon](<./colophon.md>)

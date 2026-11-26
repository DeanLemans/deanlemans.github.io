---
unlisted: false
type:
title: My lifesycle of notes
tags:
  - note-taking
publish: true
modified: 2026-11-26
id: iei1okfsst3zpm31rd8g5lax30l9g3
description: "how a note grows in my vault"
created: 2026-07-13
aliases:
  - My lifesycle of notes
  - a_possible_lifesycle_of_notes
  - a possible lifesycle of notes
---

# My lifesycle of notes

pkm community has a lot of conflicting terminology, i will try to include all for the relevant context. (see [PKM brainstorm](<./PKM_brainstorm.md>))

[zettelkasten](<../00_00-archive/Zettelkasten.md>) and PARA aren't rivals, they answer different questions.
- zettelkasten = what stage a thought is at
- PARA = where it lives /based on actionability. trying to pick 1 is why this never clicked.

## Process

```mermaid
flowchart LR
    capture["capture (fleeting)"] -->|actually engaged with it, read fully or a finished journal entry| process["process (reference)"]
    capture -->|actually engaged with it| archive["archive"]
    archive -->|smth to mine, past me too| process
    process -->|passed the test| connect["connect (permanent)"]
    connect -->|multiple zettels put together, never from scratch| create["create (blog, project, portfolio)"]
```

same funnel for everything: gardening, philosophy, school, dreams. that's kinda the idea, but its more like a flow graph then a linear line.

note only moves (folder or type) when its stage changes.

- capture = pointer/half-formed/no polish
	- inbox, phone notes, journal entries as written
- process = reading a source and writing down what it says + what i think of it
	- where it came from if aplicable
	- like my [smart notes notes](<./How_to_Take_Smart_Notes._Notes.md>) and dream stuff
- connect = pulling out 1 standalone claim that passes tests and linking it to other notes
	- the test: decontextualized, [not wikipedia](<./dont_be_wikipedia.md>), [atomic](<./atomic_permanent_zettel.md>)
	- these get [atomic permanent zettel](<./atomic_permanent_zettel.md>) type, all of them in [all_atomic_notes](<../MOC/all_atomic_notes.base>)
- create = permanent notes put together into smth for other people
	- a [blog](<./guide_for_future_blog_i_havnt_even_written_yet.md>), a project writeup, a portfolio page, a raport, a book, ETC

## Where stuff lives

PARA kinda maps onto my folders almost exactly.

- 00-raw = inbox
	- capture only, 1 inbox not 2, no separate dump
	- if smth sits >2 weeks unprocessed its dead or needs to move
- 00_00-archive = reference
	- clippings from the internet + internal (old notes i probably will not be touching again)
	- raw, unedited, smth to mine
- notes = actual notes, stage is type, not folder
	- no type = process, book and school notes
	- fleeting = half thoughts
	- atomic permanent zettel = only stuff that passed the test
- MOC = map of content, my index folders
- 01-garden_of_learning = projects/areas
	- active stuff, the emojis (🌱🌿🪴✅) already show how grown it is
- 02-digital_garden = resources
	- lists for (books, games, manga, sites)

## Related

- [How to Take Smart Notes. Notes](<./How_to_Take_Smart_Notes._Notes.md>)
- [Vault rules](<../../vault_rules.md>)
- [Note-taking MOC](<../MOC/note_taking_moc.md>)

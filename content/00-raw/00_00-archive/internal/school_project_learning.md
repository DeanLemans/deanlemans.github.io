---
title: Reflection on Project
aliases:
  - School project learning
  - POP school
  - ixyh53a84p9wcy6azoy6h1ll3ubr3r
  - sintlucas_klachten
  - Sintlucas klachten
  - yygphx80q9y56v3vxnp2lo87ki7cn5
created: 2025-05-21
modified: 2026-11-26
unlisted: false
tags:
  - sintlucas
publish: false
id: 15n3bay5sj211uxjl90o8hinouto4h
category: school
---

[](<../../../static_files/software verdieping onderzoek.pdf>)

# Reflection on Project

I made the scope way to big, and i should have build a whole godamn site, but it was fun to do. This is my final project for sintlucas, as i have realised for the final time that the things they teach us arnt useful to me. Add that to the promises they made, 2 month burnout of teachers, the *godamn drawing lessons*, and having a teacher that hasn't been teaching us for 2 whole periods (*that's 4 fucking months btw*). Unstuctured lessons and other such stuff. I have decided to drop out.
School klachten (zie hieronder)

> [!Map]- General Plan
> - 3 kleine games maken in deze period waar ik verschillende onderwerpen mix.
Of
> - 5 kleine projecten maken in deze period van elk onderwerp.
Of
> - 1 groot project waar ik alle onderwerpen die ik wil leren in 1 doe.
>
> > **Of** **mix** **van deze 3 dingen,** **ik kan mijn plan altijd nog aanpassen.
**(audio doe ik erbij also er tijd voor is)

> [!Map]- Milestones
> 1. Player can shoot en kogels weerkaatsen van objecten. (physics engine)
> 2. Player movement.
> 3. Enemy detection. (state machine)
> 4. Enemy + Player health.
> 5. Player en geweer animatie.
> 6. Enemy animatie.

> [!imap]- PDF onderzoek
> ![__temp__software verdieping onderzoek.pdf](<../../../static_files/software verdieping onderzoek.pdf>)

## Backlog

- [x] animation
- [ ] score
- [x] rewrite code so that it [staticaly typed](https://docs.godotengine.org/en/4.4/tutorials/scripting/gdscript/static_typing.html)
- [ ] **Player**
	- [x] look around/mouse follow
	- [x] player can move
	- [x] configure animation player
	- [ ] health
- [ ] **Shooting**
	[On bullet shapes](<on bullet shapes.md>)
	- [x] bullets
	- [x] cooldown(with [timer](https://docs.godotengine.org/en/4.4/classes/class_timer.html))
	- [ ] score calculation(per bounce multiplier of 2 when hitting walls)
	- [x] bounce
	- [ ] destruction(wall/player/bullet)
	- [x] walls
- [x] **Enemy**
	- [x] movement
		- [x] navigation mesh
	- [ ] state machine
		- [x] detection
	- [ ] health
- [ ] **Miscellaneous**
	- [x] configured official git plugin
	- [x] automatic build of game with GitHub action
	- [x] automatic create a release of the game
	- [x] configured new site so that I don't have to update class notebook
	- [ ] playtesting

Progress per week:

> [!Map]- Week 2:
> - player follows mouse
> ![](<../../../static_files/mouse follow script.webp>)
> - configured [git plugin](https://github.com/godotengine/godot-git-plugin) so I can commit from inside Godot.
> ![](<../../../static_files/godot-git-plugin.webp>)

> [!Map]- Week 3:
> Sick:
> Every time I commit and push github actions automatically builds and creates a release.
> ![](<../../../static_files/godot CI.webp>)
> ![](<../../../static_files/github release.webp>)

> [!Map]- Week 4:
> - sick: but I'm beginning to move my site to using [Quartz](https://github.com/jackyzha0/quartz)

> [!Map]- Week 5:
> - finished moving my site to new framework, and uploading this to my site.
> - implemented basic bounce to game
> ![](<../../../static_files/bounce script.webp>)
> - updated [Godot to version 4.4.1](https://godotengine.org/article/maintenance-release-godot-4-4-1)
> - updated [Script-IDE to version 1.7.0](https://github.com/Maran23/script-ide/releases/tag/1.7.0)

> [!Map]- Week 6:
> I got basic animation to work.
> got the shooting timer to work, so that you cant shoot infinitely fast.

> [!Map]- Week 7:
> learning about Godot [Static Typing](https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/static_typing.html) and will be rewriting code next week

> [!Map]- Week 8:
> Rewriting my code so that's its [Staticcaly Typed](https://docs.godotengine.org/en/stable/tutorials/scripting/gdscript/static_typing.html)
> currently stuck, as I cant call a variable from a unsafe space anymore.

> [!Map]- Week 9:
> I have begun creating a simple enemy, that wil chase me. this will work with a navigation mesh

> [!Map]- Week 10:
> finished creating enemy, it doest have health as that wil take to long to implement.
>
> Eneny will chase you when you are within its raycast, and will continue following you 5 seconds after you left its raycast

Difficulties:

that the origin is spinning with the mouse follow, problem was that could shoot myself in the face. so I had to lock the origin of the bullets to fix it.

interactions was difficult to work with

*What (collision) shape should my bullets be?*
most games have their bullets rectangular bullets, but more cartoon like game have them in a circle.
My bullets need to bounce of the wall, so I can make them a cube for more predictability or a circle for more chaos(as you cant really predict how they land)

==I will just test both and see which one is easier to work with.==

---

# POP school

**Specifiek:** Ik wil leren hoe ik betere games kan maken in de een Game Engine

**Meetbaar:** Ik zal mijn nieuwe games vergelijken met mijn oude games op basis van cijfers van spelervoldoening, en technische kwaliteit (performance, bugs, enz.).

**Haalbaar:** Ik zal elke week minimaal 10 uur besteden aan leren en ontwikkelen.

**Relevant:** Het verbeteren van mijn game-ontwikkelvaardigheden in een Game Engine is cruciaal voor mijn toekomstige carrière in het gameontwikkelingsvak.

**Tijdgebonden:** Ik zal dit doel bereiken na mijn stage.

## 2. De basis leren van software testing

**Specifiek:** Ik wil de basis leren van software testing in de context van game development.

**Meetbaar:** Ik zal een testing stuk schrijven en uitvoeren op een van mijn games, met duidelijke resultaten en verbeterpunten.

**Haalbaar:** Ik zal elke week minimaal 5 uur besteden aan het leren van testing methods en het toepassen daarvan.

**Relevant:** Het leren van software testing is essentieel voor het verbeteren van de kwaliteit en stabiliteit van mijn games.

**Tijdgebonden:** Ik zal dit doel bereiken tijdens mijn stage.

## 3. Feedback vragen

**Specifiek:** Ik wil regelmatig feedback vragen over mijn game-projects.

**Meetbaar:** Ik ga minimaal 3 keer per maand feedback vragen aan vrienden en/of docenten, en zal de feedback documenteren en er actie op ondernemen.

**Haalbaar:** Ik zal elke week minimaal 2 uur besteden aan het verzamelen en analyseren van feedback.

**Relevant:** Feedback is cruciaal voor het verbeteren van mijn projecten en mijn ontwikkelingsvaardigheden.

**Tijdgebonden:** Ik zal dit doel bereiken tijdens mijn stage.

---

# sintlucas\_klachten

Big problem:

1. De Docent op vrijdag die de Les practice aan het vervangen is vanwege onze creativity weggegaan, kan Amper lesgeven(niks tegen deze docent maar dit is het eerste Jaar dat hij lesgeeft), hij geeft nu Les tot er een andere creativity docent komt en Ricardo weer SD practice kan geven op vrijdag; probleem is we weten niet waneer er een andere creativity docent komt. (Dit kan een week duren of half Jaar)
2. Creativity is een nuteloos Vak omdat het teken en knippen is, en ik niek en nick hadden verwacht dat het creatief problem oplossen of creatief progameren was. Verderest is owns creativity docent weg en heeft onze SD practice docent dit nu en dat is helemaal niet handing. Ook zitten de meeste mensen bij deze Les gewoon te gamen en bijna niemand is aan de opdracht aan het werken.

Small problem:
3. Te veel dingen zijn door elkaar gemixed bij bij onze algemene SD vakken (website maken gemixed met game maken en apps maken), ik heb liever dat we onze specificatie eerder konden kiezen. En daar nu al op kunnen focusen (ik snap dat dit voor andere studenten is die nog niet weten welke specificatie Willen done).

Conclusie:
4. Tot nu toe is de sint lucas nog teleurstelend omdat we te weinig tijd besteden aan software development, en dat owns SD prac docent moet onze voor onze creativity invallen waardoor we nog minder tijd hebben voor onze lessen in sd.
[Subconsious](<../../subconscious.md>)

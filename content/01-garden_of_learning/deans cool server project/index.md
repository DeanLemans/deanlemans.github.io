---
title: Deans cool server project
aliases:
  - Deans cool server project
created: 2026-11-28
modified: 2026-11-29
unlisted: false
tags: []
publish: true
id: 8wn2znsc5ywtp54gp1o5t20b0v9mol
description: turning my shit leftover pc into a minecraft + small internet + homelab server + relay thingy
---

# Deans cool server project

> [!todo] todo
> - [x] check which packages actually exist in guix, fix the (?) ones
> - [ ] check dad has real public ipv4, not CGNAT
> - [ ] fastfetch relay
> - [ ] domain
> 	- free duckdns / dynv6 subdomain, still open which one, need to research more
> - [ ] research update cadence + alternatives (server + relay)

> [!info] context
> need server/homelab for minecraftserver. + music, pictures, ssh, my site, all alternative networks.
> dont want paid vps, so only my machines. no port forwarding at on same machine the server is on, separate relay that port forewards , no company in the middle if i can avoid it.

## Machines

| machine | where | os             | thing do?                                                                 |
| ------- | ----- | -------------- | ------------------------------------------------------------------------- |
| main    | moms  | cachyos + kde  | daily use, clients                                                        |
| server  | moms  | guix + nonguix | minecraft, site, music, files, networks                                   |
| relay   | dads  | openbsd        | public relay + offsite [Backup rule](<../../00-raw/notes/backup_rule.md>) |

```mermaid
flowchart LR
	players["minecraft: friends + strangers"] -->|"public ip, router forwards 25565 + 19132"| server["server, guix"]
	visitors["site visitors"] -->|"yggdrasil, tor, i2p, gnunet"| server
	pc["main pc"] -->|"yggdrasil, tor as backup"| server
	phone -->|"yggdrasil / onion"| server
	server -.->|"later: btrbk over yggdrasil"| relay["relay, openbsd, not yet"]
```

### Server spec

| part | what                                    |
| ---- | --------------------------------------- |
| cpu  | i5-4460, 4 cores, haswell               |
| ram  | 11.6G (purpur 6G + velocity 1G)         |
| disk | 1x 120G kingston SV300 ssd, old (~2012) |
| net  | realtek RTL8168, wired                  |
| gpu  | radeon HD 7950                          |
| boot | UEFI                                    |

> `smartctl` the ssd, its old

- enable intel igpu in bios ?

## No port forwarding

everything i use myself works without it, all connects outward:
- ssh + files over yggdrasil, tor (arti) as backup
- navidrome on phone over yggdrasil / onion
- site for tor, i2p, yggdrasil people
- reticulum, gnunet, syncthing, meshtastic
- btrbk to the relay over yggdrasil

only strangers on clearnet (minecraft friends, normal web visitors) need a machine w/ public ip. that's relay now, dads house can port forward ∴ can go.

## Why nonguix

- reproducibility, whole server = `config.scm` + `channels.scm`
- shepherd, no [systemd](https://beta.devuan.org/os/init-freedom)
- nonguix bc i care about it working, not gnu idealism.
	- structure is also architecturally better then nix.
	- kernel + firmware + intel microcode

guix if it can install it properly. if not, whatever is most practical (build/binary/pipx/script) + install steps (server only `.chezmoiscripts`) + config in dotfiles ∴ reinstall = `config.scm` + `chezmoi apply`. reproducible is nice, dont force it.

> [!warning]
> - arti, navidrome ETC = shepherd services in `config.scm` pointing at binaries that only exist after `chezmoi apply` ∴ fresh install or broken chezmoi = no way in
> - long term: own small guix packages for every system service, normal install only for my own tools

prebuilt binaries look for `/lib/ld-linux...`, guix doesnt have it. best first:
1. local package w/ nonguix `binary-build-system`: pinned release, patchelfd to store libs. survives gc, works for shepherd
2. build from source in package (`go-build-system`, `cargo-build-system`) or `guix shell`
3. static binaries (a lot of go, some rust) just run
4. `guix shell --container --emulate-fhs`: fake `/lib` + `/usr`, for one-off stuff
5. `patchelf` by hand: breaks once libs get gcd/updated, avoid

- `config.scm` = only what system needs to run + be administered (services, firewall, kernel, admin tools)
- everything for me as a user = dotfiles (chezmoi)
- packages in `config.scm` grouped in variables by job (base, network, site, minecraft ETC), easier to read + grep

## Software

### Server base

- [ ] guix system + nonguix:`config.scm` + `channels.scm`
- [ ] linux + linux-firmware + intel-microcode: kernel, firmware, cpu fixes
	- all from nonguix, prebuilt
	- linux-xanmod superseded by `linux` in nonguix
- [ ] grub-efi: bootloader
- [ ] shepherd: services
- [ ] mcron: scheduled jobs
- [ ] btrfs-progs + btrbk: snapshots, sent to relay
- [ ] smartmontools: disk health
	- no smartd service type -> own shepherd service or `smartctl` from mcron
- [ ] nftables: deny by default, only my yggdrasil addresses
	- whole yggdrasil network can reach open ports
- [ ] sysctl hardening: ptrace_scope, kptr_restrict, no redirects (in `config.scm`)
- [ ] zram (zstd): compressed swap
	- `zram-device-service-type`
- [ ] secrets: files outside store bc `/gnu/store` readable by everyone + repo public
	- velocity forwarding secret, onion key, yggdrasil key, ssh host keys, hyperzonelogin db
	- sops-guix: age-encrypted in repo -> `/run/secrets` on boot, services wait for it
	- host age key from ssh host key (?)
	- same age key on all machines
- [ ] cpu governor: `performance`, purpur needs one core
- [ ] monitoring: small mcron sh script, checks relay + services + disk health
	- own script
	- what broke -> status file, fish greeting shows it on login

```mermaid
flowchart LR
	repo["public repo, age-encrypted"] -->|"sops-guix at activation"| run["/run/secrets"]
	run --> services["services wait on sops-secrets"]
```

> [!info]
>
> | what      | pick                                                                                                                                      |
> | --------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
> | `/bin/sh` | sh, scripts are posix so fine                                                                                                           |
> | coreutils | gnu + busybox                                                                                    |                                                                                                                            |
> | network   | dhcp, provider (+ router) changes often if cheaper. everything goes over yggdrasil anyway                                             |
> | time sync | openntpd, same as relay                                                                                                                   |
> | logging   | shepherds own syslog                                                                                                                      |
> | tls       | libressl where possible. guix builds against openssl/gnutls ∴ server mostly openssl, relay libressl |
> | dns       | unbound as local cache, provider changes dont matter                                                                                         |
> | java      | openjdk 25. graalvm if extra time                                                                                 |
> | relay     | openbsd base for all                                         |

### Filesystem

- [ ] btrfs on server, no compression
- [ ] subvolumes: root, `home`, `world`, `/gnu/store`
	- store not snapshotted, huge + rebuildable
	- root not snapshotted either, system is in `config.scm` + guix rollback
	- photos + music own subvolumes once HDDs are in
- [ ] backups to relay age-encrypted before leaving server, relay never sees plaintext + still boots unattended
	- btrbk can only encrypt w/ gpg/openssl ∴ btrbk only snapshots, own script sends (`btrfs send | age | ssh`)
	- 1 broken file breaks incremental chain ∴ full send every so often
- [ ] `/tmp` on disk, not tmpfs. guix builds in `/tmp`, tmpfs + 7G minecraft = probb out of ram mid build
	- `nosuid,nodev`, no `noexec` bc it breaks guix builds
- [ ] one library on server: navidrome, 9p + btrbk all use same music folder
- [ ] 9p exports only whats needed: music + photos. (maybe more?)

```mermaid
flowchart LR
	snap["btrbk: local snapshots"] --> send["backup.sh: btrfs send | zstd | age"]
	send --> local["/var/backups, last 3"]
	local -->|"scp by hand"| pc["main pc, same age key"]
	local -.->|"later: yggdrasil"| relay["relay, never sees plaintext"]
	relay -.->|"server dies"| pc
```

> [!question] still open
> - HDDs: none for now, photos/HDD stuff later. how many + size? 2 = btrfs raid1 for photos, 1 = only relay protects it

### Login, shell, TUI

> no GUI, no browser, everything ssh.

- [ ] fish: shell, scripts in `#!/bin/sh`
- [ ] zellij: multiplexer, also for `mc`
	- not in guix -> normal install
- [ ] nnn: file manager
- [ ] zoxide, bat, eza, duf: replacements
- [ ] git, lazygit:
- [ ] chezmoi: dotfiles (guix does system)
- [ ] emacs: editor

### Minecraft

> purpur + velocity

must be usable via
1. official minecraft clients
2. ely.by (and other third party)
3. cracked clients

- [ ] FreedomChat: no chat reports, paper plugin, rewrites player messages as system messages ∴ unsigned
	- needs build for my exact version
	- clients w/o chat signing need `enforce-secure-profiles=false` (`server.properties`) + `force-key-authentication = false` (`velocity.toml`), else kicked
- [x] ely.by: works w/ hyperzonelogin (velocity plugin)
- [ ] openjdk 25: java
- [ ] purpur: game server, `25565`
	- jar
	- `server-ip=127.0.0.1`, only velocity can reach. offline mode ∴ direct `25565` = skip hyperzonelogin, join as anyone
- [ ] velocity: proxy, `25566`, `haproxy-protocol = true` jar
	- everyone through relay, home too. no PROXY header = dropped
- [ ] hyperzonelogin jar
- [ ] spark: profiler jar
- [ ] minecraft (zellij) + shepherd service: start/stop, starts on boot
	- own script
	- built on tmux rn, needs rewrite for zellij (`zellij attach --create-background`, `zellij action write-chars`)

### Ways in + networks

- [ ] openssh: keys only
	- reusing main pc key for now, change to own key per machine later
- [ ] arti: tor in rust, onion services for ssh + site
	- not in guix -> normal install
	- `arti hss ctor-migrate` old key from `/var/lib/tor/ssh/` to keep same .onion. one way, no going back to C tor
- [ ] yggdrasil: main way in, peers w/ relay
	- has `yggdrasil-service-type`
- [ ] i2pd: site on i2p
	- no service type -> own shepherd service
- [ ] reticulum (rns) + nomadnet: mesh + tui
	- not in guix -> normal install
- [ ] gnunet: gnu p2p
- [ ] meshtastic cli + contact: lora, once i have board
	- contact not checked
	- lora board: heltec v3 / lilygo t-beam, 868 MHz for NL, ≈ 20-40 euro. same board can do RNode firmware for reticulum, not both at once

### Site on every FUCKING protocol

whole site = obsidian md (this vault). sh + awk + lowdown -> semantic html (microformats + ARIA + json-ld) + gemtext -> awk -> gophermap, sh serves nex ETC from the gemtext. quartz stays on github pages, server gets semantic html (js only for the graph).

```mermaid
flowchart LR
	md["obsidian md"] --> quartz --> pages["github pages"]
	md -->|"site-update: git pull"| awk["awk: frontmatter, links, embeds, bases"]
	canvas["json canvas"] -->|"jq + awk"| html
	awk --> lowdown
	lowdown --> html["semantic html, microformats + ARIA + json-ld"]
	lowdown --> gemtext --> gophermap["gophermap (awk)"]
	mermaid["mermaid"] -->|"awk + graphviz"| html
	html --> lychee["lychee: link check"] --> rsync["rsync to /srv/site"]
	gemtext & gophermap --> rsync
	rsync --> servers["quark, gmid, geomyidae, sh for finger + nex ETC"]
	rsync --> gnunet
```

- [ ] quark (suckless): http, no tls, `80`
- [ ] gmid: gemini + titan, `1965`
- [ ] geomyidae: gopher, `70`
- [ ] inetd + sh: finger (`.plan`), `79`
	- own script on guix inetd (`inetd-service-type`)
- [ ] spartan server: spartan, `300`
	- own script or build
- [ ] inetd + sh: nex, `1900`
	- own script
- [ ] scroll reference server: scroll, `5699`
	- build, only reference server
- [ ] guppy reference server: guppy (udp), `6775`
	- build, only a reference server
- [ ] md converter: obsidian md -> semantic html -> everything else
	- pandoc + own sh + awk scripts
	- obsidian stuff (callouts, `[[links]]`, embeds, mermaid, frontmatter), probb pandoc lua filter
- gemini needs tls, gmid makes self signed cert itself
- no https now, can do later

### Files + music

- [ ] diod: 9p, yggdrasil only (no encryption)
- [ ] netcat (openbsd): quick transfers
- [ ] sftp: backup option
- [ ] navidrome: music server

### TUI clients

- [ ] bombadillo: gopher + gemini + finger
- [ ] amfora: gemini
	- not in guix -> normal install
- [ ] w3m / lynx: text web

### Relay (openbsd)

arti not packaged

- [ ] openbsd
- [ ] pf: firewall, only public ports open
	- block relay -> rest of dads lan, public machine on his network
- [ ] ddns updater: cron job, new ip -> duckdns/dynv6 when dads ip changes
- [ ] haproxy: tcp -> server over yggdrasil, mc `25565` -> `25566` w/ PROXY headers. friends dont need to type port
- [ ] socat: udp `6775` (guppy) -> server
- [ ] yggdrasil: public listener, only my 4 machines (main, server, relay, phone)
- [ ] btrbk target: offsite snapshots as `btrfs send` files
- [ ] openssh: keys only, over yggdrasil
- [ ] arti / i2pd / rnsd: optional extra nodes

> [!abstract]
> - tcp `25565`, `80`, `70`, `79`, `300`, `1900`, `1965`, `5699` + yggdrasil listen port
> - udp `6775`

### Main pc

- [ ] arti: replaces tor + torsocks, ssh ProxyCommand -> port `9150`
- [ ] yggdrasil: peers w/ relay
- [ ] 9p client (v9fs): mount server folders
- [ ] mpd + rmpc: music plays on my pc, library from 9p mount
- [ ] zellij, bombadillo/amfora, nomadnet: same clients

## Order

1. base (guix, ssh, yggdrasil)
2. relay at dads (openbsd, yggdrasil, haproxy, pf) bc backups + minecraft need it
3. backups
4. minecraft through the relay
5. site
6. rest of the networks

> [!question] still open
> - locale + keyboard
> - relay laptop: disk size (incremental `btrfs send` chains grow), ethernet or wifi
> - dads router model
> - migration: downtime, where backup before wipe, usb stick.
> - yggdrasil: relay listen port + fallback public peers
> - spartan / scroll / guppy: which server programs

## Repo layout

in public dotfiles repo, secrets via sops. one folder per machine + shared channels

```mermaid
flowchart LR
	repo["repo"] --> guix["guix/"]
	guix --> channels["channels.scm<br/>pinned guix + nonguix"]
	guix --> server["server/config.scm<br/>guix system"]
	repo --> openbsd["openbsd/relay/<br/>pf.conf, haproxy.cfg, yggdrasil.conf, rc.conf.local"]
	repo --> site["site/<br/>md converter"]
	repo --> bench["BENCHMARKS.md"]
	channels -.->|pins| server
```

```sh
sudo guix time-machine -C guix/channels.scm -- system reconfigure guix/server/config.scm
chezmoi apply
```

update = new pin from nonguix cuirass, latest guix + nonguix combo its ci evaluated ∴ less compiling from source bc ci is behind. doesnt promise every package has a binary:

```sh
curl -sL 'https://cuirass.nonguix.org/eval/latest/channels.scm?spec=nonguix' > guix/channels.scm
git diff guix/channels.scm
```

- time-machine = pinned channels in 1 step, no separate `guix pull`
- `guix weather <package>` before reconfigure, shows what has substitutes
- chezmoi stays for dotfiles, main pc is still cachyos. guix home maybe later
- separation of concerns, packages grouped by job
- took: nftables deny by default, sysctl hardening, zram, text login, benchmarks, lynis score, quick start/apply, `/tmp` mount options, cpu governor

## Nuh Uh

- ~~funkwhale~~ too heavy, navidrome fine now
- ~~restic~~ ∴ only offsite backup is btrbk to relay
- ~~wireguard~~, yggdrasil already encrypts
- ~~playit.gg~~ relay can port forward
- ~~vps~~, ~~opnsense~~, ~~irc~~, ~~btop~~, ~~tmux~~, ~~C tor~~, ~~kde~~, ~~caddy~~, ~~gui~~, ~~browser~~

## Maybe later

- gemini relatives: misfin (mail)
- old internet: nntp (INN), telnet bbs
- store and forward: nncp, uucp
- p2p: hyphanet, ipfs, scuttlebutt, nostr relay, lokinet
- radio: rnode firmware, ax.25 (needs ham license)

> [!note] RAM
> everything except minecraft < 1G, gnunet + i2pd biggest. minecraft keeps its 7G.

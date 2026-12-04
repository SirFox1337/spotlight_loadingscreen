# spotlight_loadingscreen

A cinematic loading screen for FiveM. A spotlight swings over the stage and follows the player's mouse, lighting up your server name in giant letters. News and tips run on crossed tapes, your team is listed on the side, and the real loading progress counts up in the corner.

Free and open source by **Spotlight Studios**.

![Preview](.github/preview.png)

## Features

- Spotlight beam with haze and a light pool on the floor that follows the mouse. When the mouse rests, the beam sweeps by itself.
- Giant server name in the background that lights up wherever the beam points
- Player name from the connection (handover), with a random welcome line
- News on an accent tape and tips on a dark tape, both scrolling
- Team list grouped by role, scrolls automatically when it gets long
- Server facts (framework, whitelist, voice, restarts, …)
- Live loading progress from FiveM with the current loading stage
- Music player with shuffle, ← → to change the song, ↑ ↓ for volume and Space to mute. The volume is remembered.
- Links (Discord, website, …) open in the player's browser
- Optional background images (slideshow) or a muted YouTube video
- Colors, texts and content in one file: `config.js`
- No framework needed. Works with ESX, QBCore, Qbox and standalone.

## Installation

1. Download the latest release or clone this repository into your `resources` folder.
2. Make sure the folder is named `spotlight_loadingscreen`.
3. Add `ensure spotlight_loadingscreen` to your `server.cfg`.
4. Edit `config.js`, then replace `img/logo.png` with your own logo (transparent PNG).

Only one loading screen can be active, so stop any other loading screen resource.

## Preview in the browser

Open `index.html` in Chrome or Edge. Outside of FiveM the screen plays a short fake loading sequence, so you can check your changes without joining the server. Browsers block audio until you click once on the page.

## Configuration

Everything is in `config.js`. Text inside `**double asterisks**` is shown in the accent color.

| Key | What it does |
| --- | --- |
| `server` | Name (the giant background word), tagline and logo |
| `theme` | `accent`, `background` and `text` colors as hex codes |
| `background` | `images` for a slideshow from `img/`, or a `youtube` video id. `dim` darkens them. |
| `spotlight` | `followMouse` and `idleSeconds` before the beam sweeps by itself |
| `links` | Buttons at the top right (`label`, `url`) |
| `texts` | All labels and the names of the loading stages |
| `phrases` | Random line under the player name |
| `facts` | Small facts under the welcome text (up to 6) |
| `news` | Items on the accent tape (`tag`, `text`) |
| `tips` | Items on the dark tape |
| `team` | Groups with a `color` and `members` (`name`, `role`) |
| `music` | `volume`, `shuffle` and your `songs` |

### Music

Two free songs are included (see Credits). Put your own mp3 files into the `song` folder and list them in `config.js`:

```js
music: {
	enabled: true,
	volume: 0.2,
	shuffle: true,
	songs: [
		{ file: 'song/space_city.mp3', title: 'Space City', artist: 'MintoDog' },
		{ file: 'song/my_song.mp3', title: 'My song', artist: 'Artist' },
	],
},
```

Only use music you have the rights to. With no songs listed, the player is hidden.

## When does the screen close?

`client.lua` closes the loading screen when the player spawns (`playerSpawned`, used by ESX and most spawn scripts) or when QBCore / Qbox loads the character. If neither happens, it closes 15 seconds after the session has started. Multicharacter scripts that close the loading screen themselves keep working.

## Credits

- Music: [Space City](https://opengameart.org/content/space-city) by MintoDog and [Vintage Menu](https://opengameart.org/content/vintage-menu) by iamoneabe, both CC0 (public domain) from OpenGameArt
- Fonts: [Exo 2](https://github.com/googlefonts/Exo-2.0) and [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono), both under the SIL Open Font License 1.1 (see `fonts/`)

## Support

Spotlight Studios: [discord.gg/spotlightstudios](https://discord.gg/spotlightstudios)

## License

[MIT](LICENSE). Use it, change it, share it. The Spotlight logo in `img/logo.png` is the Spotlight Studios brand and is only included as an example. Replace it with your own.

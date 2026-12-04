// Spotlight Loading Screen - configuration
// Text in **double asterisks** is shown in the accent color.

window.SpotlightConfig = {
	server: {
		name: 'Spotlight',      // the giant word in the background
		tagline: 'Roleplay',    // shown next to the logo
		logo: 'img/logo.png',   // replace with your own logo (transparent PNG)
	},

	// Colors are hex codes
	theme: {
		accent: '#20d8b8',
		background: '#050c0c',
		text: '#f2fbf9',
	},

	// Background: leave images empty for the animated stage.
	// images: files in img/ (e.g. 'img/bg1.jpg'), they fade every `interval` seconds.
	// youtube: a YouTube video id, played muted behind everything.
	background: {
		images: [],
		interval: 9,
		youtube: '',
		dim: 0.6, // darkening over images / video from 0 to 1
	},

	// The spotlight follows the mouse. After this many seconds without movement it sweeps by itself.
	spotlight: {
		followMouse: true,
		idleSeconds: 3,
	},

	links: [
		{ label: 'Discord', url: 'https://discord.gg/spotlightstudios' },
		{ label: 'Website', url: 'https://example.com' },
		{ label: 'TikTok', url: 'https://www.tiktok.com' },
	],

	texts: {
		welcome: 'Welcome back,',
		status: 'Connecting',
		statusDone: 'Ready',
		session: 'Session',
		team: 'The team',
		music: 'Now playing',
		keys: {
			music: 'Change song',
			volume: 'Volume',
			mute: 'Mute / unmute',
		},
		stages: {
			init: 'Preparing session',
			before_map: 'Loading game data',
			map: 'Loading map',
			after_map: 'Streaming world',
			session: 'Joining session',
			done: 'Spawning',
		},
	},

	// Random line under the player name
	phrases: [
		'Your story in the city continues **right here**.',
		'Grab a coffee, the city is **almost ready**.',
		'New faces, old friends, **fresh chances**.',
		'Every legend starts with **one decision**.',
	],

	// Small facts under the welcome text (up to 6)
	facts: [
		{ label: 'Framework', value: 'ESX Legacy' },
		{ label: 'Whitelist', value: 'Open' },
		{ label: 'Voice', value: 'pma-voice' },
		{ label: 'Restarts', value: '06:00 · 18:00' },
		{ label: 'Min. age', value: '16+' },
	],

	// News run on the accent tape across the screen
	news: [
		{ tag: 'Update', text: 'Car rental is live at six locations' },
		{ tag: 'Event', text: 'Winter street race on Saturday, $250,000 prize pool' },
		{ tag: 'Info', text: 'All menus got a fresh new design' },
		{ tag: 'Jobs', text: 'Taxi company is hiring, apply in Discord' },
	],

	// Tips run on the dark tape
	tips: [
		'Press **F1** to open your phone once you are in the city',
		'Return rental vehicles at the **rental point** to get your deposit back',
		'Change key bindings under **Settings › Key Bindings › FiveM**',
		'Lost? Ask in **#support** on our Discord',
	],

	// Team list, grouped. color is used for the role text.
	team: [
		{
			group: 'Management',
			color: '#20d8b8',
			members: [
				{ name: 'Sanchez', role: 'Owner' },
				{ name: 'Sanchez', role: 'Project lead' },
			],
		},
		{
			group: 'Development',
			color: '#5aa9ff',
			members: [
				{ name: 'Spotlight Studios', role: 'Developer' },
				{ name: 'Spotlight Studios', role: 'Mapper' },
			],
		},
		{
			group: 'Support',
			color: '#f5c04a',
			members: [
				{ name: 'Spotlight Studios', role: 'Admin' },
				{ name: 'Spotlight Studios', role: 'Moderator' },
				{ name: 'Spotlight Studios', role: 'Supporter' },
			],
		},
	],

	// mp3 files in the song folder. The two included songs are CC0 (free to use), see README.
	// Add your own, but only use music you have the rights to.
	music: {
		enabled: true,
		volume: 0.2,
		shuffle: true,
		songs: [
			{ file: 'song/space_city.mp3', title: 'Space City', artist: 'MintoDog' },
			{ file: 'song/vintage_menu.mp3', title: 'Vintage Menu', artist: 'iamoneabe' },
		],
	},
};

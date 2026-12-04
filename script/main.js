(() => {
	'use strict';

	const config = window.SpotlightConfig || {};
	const texts = config.texts || {};
	const inGame = typeof window.invokeNative === 'function';
	const $ = (id) => document.getElementById(id);
	const root = document.documentElement.style;

	/* ---------- helpers ---------- */

	const make = (tag, className, text) => {
		const el = document.createElement(tag);
		if (className) el.className = className;
		if (text !== undefined) el.textContent = text;
		return el;
	};

	// "plain **accent** text" -> text nodes + accent spans (config HTML is never parsed)
	const rich = (el, value) => {
		el.textContent = '';
		String(value ?? '').split(/\*\*(.+?)\*\*/g).forEach((part, index) => {
			if (!part) return;
			el.appendChild(index % 2 ? make('span', 'accent', part) : document.createTextNode(part));
		});
		return el;
	};

	const plain = (value) => String(value ?? '').replace(/\*\*/g, '');
	const pick = (list) => list[Math.floor(Math.random() * list.length)];
	const pad = (value) => String(value).padStart(2, '0');

	const hexToRgb = (hex, fallback) => {
		const match = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(String(hex || '').trim());
		return match ? match.slice(1).map((value) => parseInt(value, 16)) : fallback;
	};

	const openUrl = (url) => {
		if (inGame) window.invokeNative('openUrl', url);
		else window.open(url, '_blank', 'noopener');
	};

	const reveal = (el, delay) => {
		if (!el) return;
		el.classList.add('reveal');
		el.style.setProperty('--d', `${delay}s`);
	};

	const newsItems = () => (Array.isArray(config.news) ? config.news : []);
	const factItems = () => (Array.isArray(config.facts) ? config.facts : []);

	// Team can be a flat list or groups with members
	const teamItems = () =>
		(Array.isArray(config.team) ? config.team : []).flatMap((entry) =>
			Array.isArray(entry.members)
				? entry.members.map((member) => ({ ...member, color: member.color || entry.color }))
				: [entry]
		);

	/* ---------- theme ---------- */

	const theme = config.theme || {};
	const accent = hexToRgb(theme.accent, [32, 216, 184]);
	const background = hexToRgb(theme.background, [5, 12, 12]);
	const text = hexToRgb(theme.text, [242, 251, 249]);

	root.setProperty('--accent', `rgb(${accent.join(', ')})`);
	root.setProperty('--accent-rgb', accent.join(', '));
	root.setProperty('--bg-rgb', background.join(', '));
	root.setProperty('--text', `rgb(${text.join(', ')})`);
	root.setProperty('--text-rgb', text.join(', '));

	/* ---------- background media ---------- */

	(() => {
		const bg = config.background || {};
		const media = $('media');
		const images = Array.isArray(bg.images) ? bg.images.filter(Boolean) : [];

		media.style.setProperty('--media-dim', Math.min(Math.max(Number(bg.dim ?? 0.6), 0), 1));

		if (bg.youtube) {
			const id = encodeURIComponent(bg.youtube);
			const frame = document.createElement('iframe');
			frame.src = `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&modestbranding=1&rel=0&iv_load_policy=3`;
			frame.allow = 'autoplay';
			media.appendChild(frame);
			return;
		}

		if (!images.length) {
			media.remove();
			return;
		}

		const slides = images.map((src) => {
			const slide = make('div', 'slide');
			slide.style.backgroundImage = `url("${src.replace(/"/g, '%22')}")`;
			media.appendChild(slide);
			return slide;
		});

		let current = 0;
		slides[0].classList.add('is-visible');

		if (slides.length > 1) {
			setInterval(() => {
				slides[current].classList.remove('is-visible');
				current = (current + 1) % slides.length;
				slides[current].classList.add('is-visible');
			}, Math.max(Number(bg.interval) || 9, 3) * 1000);
		}
	})();

	/* ---------- spotlight ---------- */

	(() => {
		const settings = config.spotlight || {};
		const follow = settings.followMouse !== false;
		const idleMs = Math.max(Number(settings.idleSeconds) || 3, 0.5) * 1000;
		let x = window.innerWidth / 2;
		let y = window.innerHeight * 0.42;
		let mouseX = x;
		let mouseY = y;
		let lastMove = -Infinity;
		const start = performance.now();

		if (follow) {
			window.addEventListener('mousemove', (event) => {
				mouseX = event.clientX;
				mouseY = event.clientY;
				lastMove = performance.now();
			});
		}

		const frame = (now) => {
			const width = window.innerWidth;
			const height = window.innerHeight;
			const t = (now - start) / 1000;
			let targetX;
			let targetY;

			if (now - lastMove < idleMs) {
				targetX = mouseX;
				targetY = mouseY;
			} else {
				targetX = width / 2 + Math.sin(t * 0.32) * width * 0.3;
				targetY = height * 0.42 + Math.sin(t * 0.57 + 1) * height * 0.07;
			}

			x += (targetX - x) * 0.06;
			y += (targetY - y) * 0.06;

			const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
			const apexY = -1.5 * remPx;
			const angle = -Math.atan2(x - width / 2, y - apexY) * (180 / Math.PI);
			// where the beam hits the floor (80% down)
			const floorX = width / 2 + (x - width / 2) * ((height * 0.8 - apexY) / Math.max(y - apexY, 1));
			root.setProperty('--px', `${Math.min(Math.max(floorX, -width * 0.2), width * 1.2).toFixed(1)}px`);

			root.setProperty('--lx', `${x.toFixed(1)}px`);
			root.setProperty('--ly', `${y.toFixed(1)}px`);
			root.setProperty('--cone-angle', `${angle.toFixed(2)}deg`);
			requestAnimationFrame(frame);
		};

		requestAnimationFrame(frame);
	})();

	/* ---------- static content ---------- */

	const server = config.server || {};
	const logo = server.logo || 'img/logo.png';
	const word = String(server.name || 'Spotlight');

	$('wordGhost').textContent = word;
	$('wordLit').textContent = word;
	$('brandLogo').src = logo;
	$('heroLogo').src = logo;
	$('heroReflection').src = logo;
	$('vinylLabel').src = logo;
	$('brandName').textContent = word;
	$('brandTag').textContent = server.tagline || '';
	$('statusText').textContent = texts.status || 'Connecting';
	$('sessionLabel').textContent = texts.session || 'Session';
	$('welcomeText').textContent = texts.welcome || 'Welcome back,';
	$('playerName').textContent = (window.nuiHandoverData && window.nuiHandoverData.name) || 'Player';
	$('teamTitle').textContent = texts.team || 'The team';
	$('musicLabel').textContent = texts.music || 'Now playing';

	const keys = texts.keys || {};
	$('keyMusic').textContent = keys.music || 'Song';
	$('keyVolume').textContent = keys.volume || 'Volume';
	$('keyMute').textContent = keys.mute || 'Mute';

	if (Array.isArray(config.phrases) && config.phrases.length) {
		rich($('welcomePhrase'), pick(config.phrases));
	}

	// links
	(config.links || []).forEach((link, index) => {
		if (!link || !link.url) return;

		const anchor = make('a', 'link');
		anchor.href = link.url;
		anchor.append(make('span', 'link__no', pad(index + 1)), make('span', '', link.label || link.url), make('span', 'link__arrow', '↗'));
		anchor.addEventListener('click', (event) => {
			event.preventDefault();
			openUrl(link.url);
		});
		$('links').appendChild(anchor);
	});

	// facts
	factItems().slice(0, 6).forEach((fact) => {
		const item = make('div', 'fact');
		item.append(make('dt', '', fact.label || ''), make('dd', '', fact.value || ''));
		$('facts').appendChild(item);
	});

	// team
	(() => {
		const list = $('teamList');
		const windowEl = list.parentElement;
		const members = teamItems();

		$('teamCount').textContent = pad(members.length);

		members.forEach((member, index) => {
			const row = make('li', 'member');
			if (member.color) row.style.setProperty('--role', member.color);
			row.append(make('span', 'member__no', pad(index + 1)), make('span', 'member__name', member.name || ''), make('span', 'member__role', member.role || ''));
			list.appendChild(row);
		});

		const fit = () => {
			list.classList.remove('is-scrolling');
			list.querySelectorAll('[data-clone]').forEach((el) => el.remove());

			const height = list.scrollHeight;
			if (height <= windowEl.clientHeight) return;

			Array.from(list.children).forEach((child) => {
				const clone = child.cloneNode(true);
				clone.dataset.clone = '';
				list.appendChild(clone);
			});

			list.style.setProperty('--scroll-distance', `-${height}px`);
			list.style.setProperty('--scroll-duration', `${Math.max(height / 24, 8)}s`);
			list.classList.add('is-scrolling');
		};

		(document.fonts ? document.fonts.ready : Promise.resolve()).then(fit);
		window.addEventListener('resize', fit);
	})();

	// tapes
	const buildTape = (track, items, render, pxPerSecond) => {
		if (!items.length) {
			track.parentElement.remove();
			return;
		}

		const set = document.createDocumentFragment();
		const repeat = Math.max(1, Math.ceil(8 / items.length));

		for (let r = 0; r < repeat; r += 1) {
			items.forEach((item) => set.appendChild(render(item)));
		}

		track.appendChild(set);
		track.innerHTML += track.innerHTML; // second copy for a seamless loop

		const measure = () => {
			track.style.setProperty('--marquee', `${Math.max(track.scrollWidth / 2 / pxPerSecond, 10)}s`);
		};

		(document.fonts ? document.fonts.ready : Promise.resolve()).then(measure);
	};

	buildTape(
		$('newsTrack'),
		newsItems().filter((item) => item && item.text),
		(item) => {
			const el = make('span', 'tape__item');
			if (item.tag) el.appendChild(make('span', 'tape__tag', item.tag));
			el.append(make('span', '', plain(item.text)), make('span', 'tape__star', '✦'));
			return el;
		},
		70
	);

	buildTape(
		$('tipTrack'),
		(Array.isArray(config.tips) ? config.tips : []).filter(Boolean),
		(tip) => {
			const el = make('span', 'tape__item');
			el.append(rich(make('span'), plain(tip).replace(/\.$/, '')), make('span', 'tape__star', '/'));
			return el;
		},
		45
	);

	// entrance timing
	reveal(document.querySelector('.top'), 0.1);
	reveal($('welcomeText'), 0.35);
	reveal($('playerName'), 0.45);
	reveal($('welcomePhrase'), 0.6);
	reveal($('facts'), 0.75);
	reveal(document.querySelector('.team'), 0.55);
	reveal(document.querySelector('.music'), 0.8);
	reveal(document.querySelector('.progress'), 0.9);

	/* ---------- timer ---------- */

	(() => {
		const started = Date.now();
		setInterval(() => {
			const seconds = Math.floor((Date.now() - started) / 1000);
			$('elapsedText').textContent = `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;
		}, 1000);
	})();

	/* ---------- music ---------- */

	(() => {
		const music = config.music || {};
		const songs = Array.isArray(music.songs) ? music.songs.filter((song) => song && song.file) : [];
		const audio = $('audio');
		const box = $('music');
		const meter = $('meter');
		const STORAGE_KEY = 'spotlight_loadingscreen_volume';
		const SEGMENTS = 10;

		if (music.enabled === false || !songs.length) {
			box.style.visibility = 'hidden';
			return;
		}

		for (let i = 0; i < SEGMENTS; i += 1) {
			const bar = document.createElement('i');
			bar.style.height = `${35 + (i / (SEGMENTS - 1)) * 65}%`;
			meter.appendChild(bar);
		}

		let index = music.shuffle === false ? 0 : Math.floor(Math.random() * songs.length);
		let wantsPlay = true;
		const stored = localStorage.getItem(STORAGE_KEY);
		let volume = stored !== null && Number.isFinite(Number(stored)) ? Number(stored) : Math.min(Math.max(Number(music.volume ?? 0.2), 0), 1);

		const renderState = () => box.classList.toggle('is-paused', audio.paused);

		const renderVolume = () => {
			audio.volume = volume;
			const on = Math.round(volume * SEGMENTS);
			Array.from(meter.children).forEach((bar, i) => bar.classList.toggle('is-on', i < on));
		};

		const play = () => {
			const promise = audio.play();
			if (promise && promise.catch) promise.catch(renderState);
		};

		const load = (next) => {
			index = (next + songs.length) % songs.length;
			const song = songs[index];
			audio.src = song.file;
			$('songTitle').textContent = song.title || song.file;
			$('songArtist').textContent = song.artist || '';
			if (wantsPlay) play();
			renderState();
		};

		const togglePlay = () => {
			wantsPlay = audio.paused;
			if (wantsPlay) play();
			else audio.pause();
		};

		const setVolume = (value) => {
			volume = Math.round(Math.min(Math.max(value, 0), 1) * 100) / 100;
			localStorage.setItem(STORAGE_KEY, String(volume));
			renderVolume();
		};

		audio.addEventListener('play', renderState);
		audio.addEventListener('pause', renderState);
		audio.addEventListener('ended', () => load(index + 1));
		audio.addEventListener('error', () => {
			if (songs.length > 1) setTimeout(() => load(index + 1), 300);
		});

		$('prevSong').addEventListener('click', () => load(index - 1));
		$('nextSong').addEventListener('click', () => load(index + 1));
		$('toggleSong').addEventListener('click', togglePlay);

		window.addEventListener('keydown', (event) => {
			const actions = {
				ArrowLeft: () => load(index - 1),
				ArrowRight: () => load(index + 1),
				ArrowUp: () => setVolume(volume + 0.1),
				ArrowDown: () => setVolume(volume - 0.1),
				Space: togglePlay,
			};
			const action = actions[event.code];
			if (!action) return;
			event.preventDefault();
			action();
		});

		// Browsers block autoplay until the first click, FiveM does not
		const unlock = () => {
			if (wantsPlay && audio.paused) play();
			window.removeEventListener('pointerdown', unlock);
		};
		window.addEventListener('pointerdown', unlock);

		renderVolume();
		load(index);
	})();

	/* ---------- loading progress ---------- */

	(() => {
		const stages = texts.stages || {};
		const ORDER = ['init', 'before_map', 'map', 'after_map', 'session', 'done'];
		const STAGE_BY_TYPE = {
			INIT_CORE: 'init',
			INIT_BEFORE_MAP_LOADED: 'before_map',
			MAP: 'map',
			INIT_AFTER_MAP_LOADED: 'after_map',
			INIT_SESSION: 'session',
		};
		const fill = $('barFill');
		const percentText = $('percentText');
		let stageIndex = -1;
		let target = 0;
		let shown = 0;
		let done = false;

		const setStage = (key) => {
			const index = ORDER.indexOf(key);
			if (index < stageIndex) return;
			stageIndex = index;
			$('stageIndex').textContent = pad(index + 1);
			$('stageText').textContent = stages[key] || key;
		};

		const setTarget = (value, allowFull) => {
			target = Math.max(target, Math.min(value, allowFull ? 100 : 99));
		};

		const finish = () => {
			if (done) return;
			done = true;
			setTarget(100, true);
			setStage('done');
			document.body.classList.add('is-done');
			$('statusText').textContent = texts.statusDone || 'Ready';
		};

		const tick = () => {
			if (!done && target < 95) target += 0.01; // never look frozen
			shown += (target - shown) * 0.07;
			if (Math.abs(target - shown) < 0.05) shown = target;
			fill.style.width = `${shown}%`;
			percentText.textContent = pad(Math.min(Math.floor(shown), 100));
			requestAnimationFrame(tick);
		};

		const handlers = {
			loadProgress: (data) => setTarget((Number(data.loadFraction) || 0) * 100),
			startInitFunction: (data) => STAGE_BY_TYPE[data.type] && setStage(STAGE_BY_TYPE[data.type]),
			startInitFunctionOrder: (data) => STAGE_BY_TYPE[data.type] && setStage(STAGE_BY_TYPE[data.type]),
			startDataFileEntries: () => setStage('map'),
			performMapLoadFunction: () => setStage('map'),
			endInitFunction: (data) => data.type === 'INIT_SESSION' && finish(),
		};

		window.addEventListener('message', (event) => {
			const data = event.data || {};
			const handler = handlers[data.eventName];
			if (handler) handler(data);
		});

		setStage('init');
		requestAnimationFrame(tick);

		// Browser preview: fake loading sequence
		if (!inGame) {
			[
				[0, 'startInitFunction', { type: 'INIT_CORE' }],
				[1500, 'startInitFunction', { type: 'INIT_BEFORE_MAP_LOADED' }],
				[2500, 'loadProgress', { loadFraction: 0.12 }],
				[4500, 'startDataFileEntries', {}],
				[5000, 'loadProgress', { loadFraction: 0.31 }],
				[8000, 'loadProgress', { loadFraction: 0.52 }],
				[10000, 'startInitFunction', { type: 'INIT_AFTER_MAP_LOADED' }],
				[10500, 'loadProgress', { loadFraction: 0.68 }],
				[13000, 'loadProgress', { loadFraction: 0.84 }],
				[15000, 'startInitFunction', { type: 'INIT_SESSION' }],
				[16000, 'loadProgress', { loadFraction: 0.95 }],
				[19000, 'endInitFunction', { type: 'INIT_SESSION' }],
			].forEach(([delay, eventName, data]) => {
				setTimeout(() => window.postMessage({ eventName, ...data }, '*'), delay);
			});
		}
	})();
})();

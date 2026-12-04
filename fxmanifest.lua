fx_version 'cerulean'
game 'gta5'
lua54 'yes'

name 'spotlight_loadingscreen'
author 'Spotlight Studios | discord.gg/spotlightstudios'
description 'Cinematic loading screen with a mouse-controlled spotlight, news tapes, team list, music player and live loading progress'
version '1.0.0'

loadscreen 'index.html'
loadscreen_manual_shutdown 'yes'
loadscreen_cursor 'yes'

client_script 'client.lua'
server_script 'server.lua'

files {
	'index.html',
	'config.js',
	'css/*.css',
	'script/*.js',
	'fonts/*.woff2',
	'img/**/*',
	'song/*'
}

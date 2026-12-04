local closed = false

local function closeLoadingScreen()
	if closed then
		return
	end

	closed = true
	ShutdownLoadingScreen()
	ShutdownLoadingScreenNui()
end

AddEventHandler('playerSpawned', closeLoadingScreen)
RegisterNetEvent('QBCore:Client:OnPlayerLoaded', closeLoadingScreen)

CreateThread(function()
	while not NetworkIsSessionStarted() or not DoesEntityExist(PlayerPedId()) do
		Wait(500)
	end

	Wait(15000)
	closeLoadingScreen()
end)

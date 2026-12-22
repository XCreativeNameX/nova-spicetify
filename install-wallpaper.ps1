# Adds Nova to Wallpaper Engine's Installed list. Run it again after changing theme.js.
$steam = (Get-ItemProperty HKCU:\Software\Valve\Steam -ErrorAction SilentlyContinue).SteamPath
$projects = "$steam\steamapps\common\wallpaper_engine\projects\myprojects"
if (-not $steam -or -not (Test-Path $projects)) { throw "Wallpaper Engine was not found. Copy the wallpaper folder and theme\theme.js into its projects\myprojects\nova folder yourself." }
New-Item -ItemType Directory -Force "$projects\nova" | Out-Null
Copy-Item "$PSScriptRoot\wallpaper\*", "$PSScriptRoot\theme\theme.js" "$projects\nova" -Force
"Added to $projects\nova"

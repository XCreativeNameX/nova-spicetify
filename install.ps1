# Links Nova into Spicetify and turns it on. Go back: spicetify config current_theme marketplace; spicetify apply
$link = "$env:APPDATA\spicetify\Themes\Nova"
if (-not (Test-Path $link)) { New-Item -ItemType Junction -Path $link -Target "$PSScriptRoot\theme" | Out-Null }
spicetify config current_theme Nova color_scheme Nova inject_css 1 inject_theme_js 1 replace_colors 1
spicetify apply

# Nova

A clean, dark, black and white Spotify theme with a live Andromeda galaxy behind everything. Only album covers keep their color.

![An album page in Nova](pictures/album.png)

![An artist page in Nova](pictures/artist.png)

## Install

Find **Nova** under Themes in the [Spicetify Marketplace](https://github.com/spicetify/marketplace), or on Windows download this page and run `install.ps1`.

## Wallpaper Engine

The same galaxy also works as a live desktop wallpaper: download this page, run `install-wallpaper.ps1`, then pick **Nova** under Installed in Wallpaper Engine.

## The galaxy

![Ten seconds of the galaxy without Spotify on top](pictures/andromeda.webp)

This is the galaxy without Spotify on top, centered to fit; behind Spotify it is dimmed so text stays easy to read. [Sharper video](pictures/andromeda.mp4).

About 110,000 stars drawn live by your graphics card, at 3 million years per second. It stands still if your system asks for reduced motion. To make it darker or brighter, change `--veil` in `theme/user.css` (a lower number is brighter; stay between .7 and 1).

The motion comes from published papers:

- Speeds and direction: [Chemin 2009](https://arxiv.org/abs/0909.3846), [Corbelli 2010](https://arxiv.org/abs/0912.4133)
- How stars of different ages move: [Quirk 2019](https://arxiv.org/abs/1811.07037), [Dorman 2015](https://arxiv.org/abs/1502.03820)
- Disk thickness: [Dalcanton 2023](https://arxiv.org/abs/2304.08613)
- Ring and arms: [Lewis 2015](https://arxiv.org/abs/1504.03338), [Tenjes 2017](https://arxiv.org/abs/1701.05815)
- Center and bar: [Blaña Díaz 2017](https://arxiv.org/abs/1612.02319), [Blaña Díaz 2018](https://arxiv.org/abs/1808.07494)

Not exact: orbit shapes in the center are estimates, the galaxy is tipped towards you so its rings show, and the part Hubble did not photograph is filled in from the other side.

## Credit

The pattern of arms and dust was made from Hubble's 2025 Andromeda mosaic: NASA, ESA, B. Williams (University of Washington), Z. Chen, L. C. Johnson; image processing J. DePasquale (STScI). They are not involved in this theme.

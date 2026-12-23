# Candy Cane Lab

A Christmas physics puzzle game for two players. Draw a line, it turns solid and falls, and you use it to solve the level. 20 levels set in Seattle, Chennai and Japan.

It is a plain web page with no build step. Open `index.html` through any web server.

## Put it online with GitHub Pages

1. Open the repository's Settings, then Pages.
2. Under "Build and deployment", choose "Deploy from a branch", then `main` and `/ (root)`, and save.
3. After a minute or two the game is at `https://<your-username>.github.io/candy-cane-lab/`.

## Good to know

- Easy, Medium and Hard are set per player. They change ink, spare shapes, hold time and hints (`tune` in `engine.js`).
- Each player picks a nickname from the list or types one. It is saved only on that device.
- Progress is kept in the browser on each device. It does not move between phones.
- On a phone, use "Add to Home Screen" for an app icon.

## Files

- `engine.js`: physics, the 20 levels and their rewards
- `art.js`: all the drawing, and the pointers that explain each level
- `guides.js`: one working solution per level, shown by Hint on Easy
- `index.html`: the map, players, saving and sound
- `tests/solve-all.js`: solves every level; run `node tests/solve-all.js` after changing one
- `planck.min.js`: the Planck.js 1.4.2 physics library (MIT, see `planck-LICENSE.txt`)

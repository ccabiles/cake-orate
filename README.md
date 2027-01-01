# Cake-orate

A cozy first-person cake decorating game that runs in the browser. Frost, pipe and top cakes in 3D, then sell them in a run-down little shop and help it grow.

## Play it on your own computer

Serve this folder with any static web server, then open the address it prints:

```
python3 -m http.server
```

The game needs an internet connection, because it loads three.js and its fonts from the web. Progress is saved in the browser you play in.

## Change it

`index.html` is built from the files in `src/`, so edit those and then run:

```
bash build.sh
```

- `src/`: the page, its styles and the game code
- `icons/`: browser tab and home screen icons
- `brand/`: logos and the large app icon

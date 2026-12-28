# Highway Hustle: notes for the next chat

Last updated: December 27, 2026. Written by Claude for Ensar's next chat in this Project.

## Where things are

- GitHub: https://github.com/EnsarCodex/highway-hustle (public)
  - branch `main`: `Highway_Hustle.html` = NEWEST game, `index.html` = OLD game from Nov 18 (backup), `README.md` = note that says which is which
  - branch `workshop`: the pieces the game is built from, plus this file
- Play the new game: https://ensarcodex.github.io/highway-hustle/Highway_Hustle.html (updates 1 to 2 minutes after a push to main)
- The short link https://ensarcodex.github.io/highway-hustle/ still opens the OLD game, because it uses index.html
- Private game page in Claude: https://claude.ai/artifact/SpLBEnB4yjUDukZEXq8GDj (slug d1103ddb-b5dd-4b5f-a365-bb14c044b716). It is OLDER than GitHub: it misses the wider inside view, the speedometer fix, and the Daily Reward and music fix.

## Everything we have done

**Driving**
- New camera and an easier view of the road
- Acceleration tuned: each car has its own speed (Hyper GT 0-100 in 2.9 s, Heavy Hauler in 7.7 s)
- Smooth lane changes, and a steering wheel that really turns
- Inside view with the eye button: driver's seat, speed screen, working mirror, finger steering
- Wider view inside the cars and a fixed speedometer

**Cars**
- All 6 player cars rebuilt: Red Racer, Street Coupe, Rally Hatch, Muscle GT, Hyper GT, Heavy Hauler
- Full insides and a driver, shiny clear coat paint
- Every car keeps its own color and wrap; the original color is free
- Better wraps, with a list of them
- Traffic cars rebuilt with better rims and full insides

**World and graphics**
- Farms, city, mountains, trees and more, instead of empty flat grass
- Detailed road and grass, reflections on the road, glow, light beams, sun rays, color grading
- Graphics setting: Low, Medium, High

**Garage**
- New room, rounder shapes, better tool cases, new buttons
- A mechanic who really touches the car when he works

**Sound**
- Real engine sound for every car, no scream at top speed, no low humming
- New song, and a better balance between the music and the car
- Pothole, oil and crash sounds and animations

**Menus**
- New home screen and updated How to Play
- Spin wheel no longer pops up after a crash

**Fixed on December 27**
- Daily Reward can be claimed only once a day
- Music plays in the Claude file preview too
- The game was drawing every picture twice; now once, so it is faster

**GitHub on December 27**
- GitHub connected to Claude, newest game saved, README note added, building pieces saved on branch `workshop`

## Working with Ensar

- English only, short and simple. Turkish sentences in his messages are voice-typing noise.
- One small step at a time, a visible result, and one clear question at the end.
- When he is stuck on a screen, draw a red arrow on his own screenshot.
- He plays on a Samsung Android tablet, on its side, about 1210 x 620.
- Be honest: nothing is tested on his real tablet, and Claude can't hear the sound.
- Never ask for passwords, codes or GitHub tokens in the chat.
- When he says "save it to GitHub": update `Highway_Hustle.html` on `main`, the date in `README.md`, and the pieces on `workshop`. Ask before replacing or deleting `index.html`.

## How to build

1. Get branch `workshop`.
2. Change the pieces, never `Highway_Hustle.html` itself.
3. Run `python3 fix.py` in that folder. It starts from `original.html` (never edit it) and writes `Highway_Hustle.html`. Every patch checks its match count, so it stops if something does not fit.
4. After changing a car's shape: `node gpics.js Highway_Hustle.html && python3 fix.py` (new menu pictures).

Pieces: `sport.js` player cars, `cabin.js` their insides, `traffic.js` and `tin.js` traffic cars and insides, `world.js` world, road and light on it, `fx.js` glow, sun rays, colors, `drive.js` steering, inside view and mirror, `hits.js` pothole/oil/crash, `home.js` home screen, `garage_ui.js` + `room.js` + `man.js` garage and mechanic, `help.js` How to Play, `sound.js` engine, `songplay.js` + `song/song.mp3` music. `garfix.py`, `manfix.py`, `carfix.py`, `worldfix.py` put them in.

## Tests

Run from the main folder: `node tests/NAME.js Highway_Hustle.html`. They need `npm i playwright three@0.128` and Google Chrome at /usr/bin/google-chrome; some paths may need fixing.

- `sb` locked frame like the Claude file preview (Daily Reward and music), `acc2` acceleration, `hq` memory leaks, `gx` garage and shop, `col` car colors, `hit` crashes, `sp` spin wheel, `wt` world, `gq` graphics setting, `fp2` + `fps6.py` inside view of all cars, `fpt` finger steering, `cmp` screenshots
- `ov` needs up to 10 minutes. `hc` and `me3` run out of time.

## Things to know

- three.js r128 is loaded from the internet, so the game does not start offline yet.
- The Claude file preview blocks saving. A backup memory at the top of the page keeps the game working there, but money starts over when it is closed.
- Colors and wraps are saved per car (`hhCarLooks`), graphics in `hhGraphics`, view in `hhView`.
- Exactly one game loop. Grass and road shaders need different cache keys. The light target needs `stencilBuffer:true`, or the Hyper GT flickers.
- Speed: inside view costs about 30% more than outside. Medium graphics cost about 30% less than High, Low about 60% less.
- Last build: the Daily Reward, music, acceleration, garage and spin wheel tests passed. The other tests were last run on an earlier build.

## Ideas offered, not started

1. Make the game work without internet (suggested next step, needed for Google Play)
2. Replace old `index.html` with the new game, so the short link opens the new one
3. Fix or remove the leaderboard (old code)
4. Real "Watch ad" on Spin & Win (it is fake now)
5. Drivers in traffic cars; Heavy Hauler in black; more detailed materials in the garage and on cars
6. Package it for Google Play

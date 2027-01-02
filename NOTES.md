# Highway Hustle: notes for the next chat

Last updated: January 1, 2027. Written by Claude for Ensar's next chat in this Project.

## Where things are

- GitHub: https://github.com/EnsarCodex/highway-hustle (public)
  - branch `main`: `Highway_Hustle.html` = NEWEST game, `index.html` = small page that opens the newest game, `OLD_game_November.html` = OLD game from Nov 18 (backup), `README.md` = note that says which is which
  - branch `workshop`: the pieces the game is built from, plus this file
- Play the new game: https://ensarcodex.github.io/highway-hustle/Highway_Hustle.html (updates 1 to 2 minutes after a push to main)
- The short link https://ensarcodex.github.io/highway-hustle/ opens the newest game too
- Private game page in Claude: https://claude.ai/artifact/SpLBEnB4yjUDukZEXq8GDj (slug d1103ddb-b5dd-4b5f-a365-bb14c044b716). It is much OLDER than GitHub: it misses everything from December 27 and 28.

## Everything we have done

**Driving**
- New camera and an easier view of the road
- Acceleration tuned: each car has its own speed (Hyper GT 0-100 in 2.9 s, Heavy Hauler in 7.7 s)
- Steering wheel that really turns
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

**New on December 27 and 28**
- The game works without internet (three.js is inside the file), and has a loading screen
- Lower camera behind the car, modern driving screen (speed and RPM dial, big buttons), new pause and crash screens
- Real-car steering, no lanes: hold left or right (A/D, arrows, screen buttons, or pull the wheel in the inside view), let go to drive straight. The car turns around its middle; yaw = sideways speed / maximum * 12.5 degrees; the body leans 5.5 degrees to the outside; the guard rail gives sparks and a small push back. He wants it to feel like Traffic Racer
- 5 lanes of traffic, always one free way through, NOS button with a tank (refilled by bottles and close passes), booster lane removed
- Damage Cost: pay coins after a crash and drive on, the price goes up each time
- New Spin & Win wheel
- 5 maps, chosen after PLAY, then START: Summer (free), Fall $1,500 +25% coins, Snow $4,000 +50% and a bit slippery, Desert $8,000 +75%, Neon City $15,000 double coins and always night with rain
- Every map has its own song; the home screen keeps its first song, he loves it
- Realistic engine and gear change sounds; the driver's hand moves the gear stick
- Doors, windows and glass inside all cars, front window repaired
- Traffic: drivers and passengers, 3 new kinds of motorbikes (sport, cruiser, delivery scooter), vehicles blink and change lanes

## Working with Ensar

- English only, short and simple. Turkish sentences in his messages are voice-typing noise.
- One small step at a time, a visible result, and one clear question at the end.
- When he is stuck on a screen, draw a red arrow on his own screenshot.
- He plays on a Samsung Android tablet, on its side, about 1210 x 620.
- Be honest: nothing is tested on his real tablet, and Claude can't hear the sound.
- Never ask for passwords, codes or GitHub tokens in the chat.
- Ensar said on December 31, 2026: EVERY time he gets a new `Highway_Hustle.html`, also save it to GitHub and give him the links (play link and GitHub page). No need to ask first.
- Saving to GitHub means: update `Highway_Hustle.html` on `main`, the date in `README.md`, the pieces on `workshop`, and the number after `v=` in `index.html` (3 places), or browsers may keep showing the old version.

## How to build

1. Get branch `workshop`.
2. Change the pieces, never `Highway_Hustle.html` itself.
3. Run `python3 fix.py` in that folder. It starts from `original.html` (never edit it) and writes `Highway_Hustle.html`. Every patch checks its match count, so it stops if something does not fit.
4. After changing a car's shape: `node gpics.js Highway_Hustle.html && python3 fix.py` (new menu pictures).

Pieces: `sport.js` player cars, `cabin.js` their insides, `traffic.js` and `tin.js` traffic cars and insides, `world.js` world, road and light on it, `fx.js` glow, sun rays, colors, `drive.js` steering, inside view and mirror, `hits.js` pothole/oil/crash, `home.js` home screen, `garage_ui.js` + `room.js` + `man.js` garage and mechanic, `help.js` How to Play, `sound.js` engine, `songplay.js` + `song/` music, `hud.js` driving screen, pause and crash screen, `pay.js` damage cost, `wheel.js` spin wheel, `nos.js` NOS, `maps.js` + `maps.json` map menu, `people.js` people in the traffic and motorbikes, `phone.js` own layout for phones held sideways, height up to 440 (December 31, picture test: `phone.test`), `small.js` settings in the pause menu, very small phones, commas (test: `small.test`), `board.js` leaderboard: 10 best runs on this device (test: `board.test`), `safe.js` quitting saves the run, leaving the game pauses it, top buttons work with a second finger (December 30, test: `safe.test`), `loading.html` loading screen, `three.min.js` three.js r128. `garfix.py`, `manfix.py`, `carfix.py`, `worldfix.py` put them in.

Songs: `python3 song/make.py FluidR3_GM.sf2` writes the five map songs (needs fluidsynth, ffmpeg, numpy, scipy, mido). The instruments are FluidR3 GM by Frank Wen, free MIT licence. `song/check.py` measures them.

## Tests

Run from the main folder: `node tests/NAME.js Highway_Hustle.html`. They need `npm i playwright three@0.128` and Google Chrome at /usr/bin/google-chrome; some paths may need fixing.

- `sb` locked frame like the Claude file preview (Daily Reward and music), `acc2` acceleration, `hq` memory leaks, `gx` garage and shop, `col` car colors, `hit` crashes, `sp` spin wheel, `wt` world, `gq` graphics setting, `fp2` + `fps6.py` inside view of all cars, `fpt` finger steering, `cmp` screenshots
- New: `steer` real fingers and keys, `body` front and back move together, `drivebot` robots drive through the traffic (the "path" robot must have 0 crashes), `lanechange` safe lane changes, `traffic` how full the lanes are, `maps.test` map menu, `mapdrive` long drive on every map, `music` right song on every screen, `first` first tap, `pay.test`, `nos.test` (slow, up to 2 minutes), `spin`, `gear`, `snd` + `ana.py` + `rpm` sound, `cab` inside views, `pics` pictures of the maps. These need the FULL path of the html file.
- `ov` needs up to 10 minutes. `hc` and `me3` run out of time.

## Things to know

- Traffic is placed around a planned free path (`plan` in `world.js`). Anything new on the road must respect it, or the game becomes unfair.
- Never put a `//` note in the middle of a line of code: that broke the steering once.
- Test game files with free coins are made only for Ensar to try things. They do not belong on GitHub.
- Saved in the browser: `hhMap`, `hhOwnedMaps`, `hhSteerTip`.
- The Claude file preview blocks saving. The home screen shows a red message there (`hhNoSave` in `board.js`, test: `keep.test`). A backup memory at the top of the page keeps the game working there, but money starts over when it is closed.
- Colors and wraps are saved per car (`hhCarLooks`), graphics in `hhGraphics`, view in `hhView`.
- Exactly one game loop. Grass and road shaders need different cache keys. The light target needs `stencilBuffer:true`, or the Hyper GT flickers.
- Speed: inside view costs about 30% more than outside. Medium graphics cost about 30% less than High, Low about 60% less.
- UPGRADES 2.0 (December 31, Ensar asked for it because +3 km/h was too little). All numbers are in one place in `fix.py` ("UPGRADES 2.0"): `hhTopSpeed`, `hhSpeed0`, `hhSideMax`, `hhNosFill`, `hhMagR`, `hhCoinPay`, `hhSlowTime`, `hhMagnet`. The garage cards show now and next level from the same functions. Engine +8 km/h per level, Handling helps up to level 20, Armor 3 levels ($400, $1,500, $4,000) with one more free crash each (`armorReady` is a number now), NOS +1 s and faster refill, real Coin Magnet, Cash +10% and road coins +$5, Slow-Mo +1.5 s and +10% score. Test: `upg.test`, `arm.test`. Traffic checked with Engine 20 on Red Racer and Hyper GT: the "path" robot had 0 crashes.
- GRAPHICS 2.0 (December 31, Ensar asked for 6 things). 1) Vents, grilles and a fuel cap line are cut into the paint of all 6 cars by the paint shader: tables `CUTS` and `GAPS` in `sport.js`. 2) Clear coat: stronger gloss layer in `inject` (`sport.js`), street lamps and neon slide over the paint (`hhPaintU`). 3) Puddles with sharp mirror pictures on the Neon City road (`pud` in `world.js`), sharper road mirror there. 4) The faces of the neon signs glow (`MT.board`). 5) Headlight beams (`HL`, player) and beams of the traffic (`TL`, `trafficBeams`), rain drops shine inside the player's beams. 6) Motion blur in the last pass of `fx.js` (`mbK`), starts at 85 km/h, stronger with NOS, your car and the end of the road stay sharp, off in the pause. High shows all, Medium has no road mirror, Low has no blur and no glow. High costs about 10 to 20% more than before, Low the same. Picture tests: `gfx`, `cars6`, `all6`. In shaders: never `pow` of a number that can be below 0 (it made black dots).
- REAL SPEED (December 31, Ensar: "200 does not feel like 400"). The road was moving like about 80 km/h. Now `hhRoadK` in `fix.py` moves the road, rails, scenery, potholes and oil about 3 times faster at the start (0.36 m per second for each km/h on the dial). Traffic, coins and the planned free path keep the old speed `eff`, so the timing did not change. Potholes and oil start further away. Also: camera stretch in `hhChase`, wind streaks (`wind` in `world.js`, on Low too), blur from 60 km/h, rail posts 6 m apart (closer posts seem to run backwards), louder wind. Tests: `rush` (measures the road), `hitch` (stutter), `drivebot`: "path" robot 0 crashes, with Engine 20 too.
- MODES (December 31, Ensar's idea from December 28). PLAY opens a mode window (`modes.js`): Endless (then the map window), Missions, Free Roam. `hhMode()` says which one runs.
- MISSIONS (`modes.js`): 10 missions in the table `MIS` (goal `g`, star times `t`, prize `p`, map). They open one after another. A crash ends a mission. Stars are saved in `hhMissions`. Last one: boss race against the black Night Racer. A robot finished 9 of 10 (`tests/missions.js`); "5 close passes" is only checked for counting (it got 2), Ensar must try if it is too hard.
- FREE ROAM (`roam.js`): 6 x 6 blocks, table `MAP` (H houses, D downtown, P park, G gas, K square), streets every 64. The city uses the same scene; the highway is hidden and `hhWorld.city` swaps the highway pieces for city blocks. Own loop through `nextLoop`, own steering and camera, crashes only slow you down, hold BRAKE to go back. Traffic follows lanes, traffic lights and turns. 46 coins, 10 hidden stars ($300 each, $5,000 more for all, saved in `hhRoamStars`). Robot test: `tests/roam_robot.js`, 5 minutes wild driving, never outside the map, no traffic jam. Drawing costs the same as the highway.
- FREE ROAM 2 (December 31, after Ensar drove it on his tablet). 1) He said the back of the car swings out wildly and the front should lead: the car now turns around its BACK axle (`AX` in `drive` in `roam.js`), slower and softer, no extra slide, the camera follows the back axle, the front wheels turn more. 2) Seats and people in the city traffic near you (38 units, 16 on Low). 3) Five cities in the table `CITY`: Sunny City, Maple Town, Snow Village, Desert Town, Neon City, all free, each with its own streets, weather, song and 10 stars (`hhRoamStars`, `hhRoamStars_fall` ...). DRIVE opens the city window (`rmPick`), `hhRoam.go('neon')` starts one directly. City pictures: `city_...` in `maps.json`.
- CITY TURNING (December 31, evening): Ensar said turning was far too slow and the car could not turn. The turn formula `w` in `drive` (`roam.js`) is now about twice as fast, steering reacts faster, BRAKE turns tighter, and a hard turn takes speed away so corners work with the gas held. Still around the back axle. Test `corner`: a 90 degree corner must be clearly under 14 wide (one street) up to 80 km/h. Now 60 km/h = 0.7 s and 6.6 wide, 100 km/h = 13.2 wide.
- CITY CAMERA (December 31, night): Ensar sent a picture, the front seemed to swing out. The camera was too slow, so the car stood sideways on the screen. Now the camera in `cam` (`roam.js`) turns together with the car (rate 15) and looks at a point between the middle and the back axle. Car on the screen turned 9 degrees at most (was 19). Also: smoother turn start (`yr`), a bit more grip, the body leans, and the car straightens itself along a street when you let go. Test `angle` measures it.
- SMALL FILE (January 1, 2027): Ensar wanted the file as small as possible with sharp details. 9.49 MB became 4.32 MB. Songs are Opus now (`music/*.ogg`: map songs 40k made from the full recordings of `song/make.py`, home song 56k), big menu pictures are AVIF, and `pack.py` (last step of `fix.py`) squeezes the code. `Highway_Hustle.html` is the packed game, `Highway_Hustle_open.html` is the same game readable, for searching mistakes. Needs `npm i esbuild fflate` (folder in `HH_MIN`) and `pip install zopfli`. Test `same` compares two files pixel by pixel: 0 pixels different in 3 scenes. Test `locked`: starts in a window without saving, like the Claude app. Music is still about 80% of the file. Very old iPhones may play no music (Opus).
- CITY LIFE (January 1, 2027, Ensar chose all 10 ideas). `life.js`, put inside `roam.js` at `/*LIFE*/` by `fix.py`. 1) People (`walk`, 40 on High) always jump away, never hit. 2) Day and night: next stage every 42 s (`hhWorld.time`). 3) Parked cars (`slots`, pool of 12). 4) Police (`police`, `way`): 4 hard crashes in 26 s, levels 1 to 3, fine $100 per level, $400 per level for getting away (more than 58 away for 7 s). 5) Taxi (`newGuest`, `taxi`). 6) Races (`race`, `raceTick`): 10 gates, 3 rivals, $600 / $300 / $100. 7) Ramps (`ramp`, `ground`) and drifting (`drifting`: BRAKE and a hard turn above 60 km/h; normal driving is unchanged, he hates a back that swings out by itself). 8) Gas stations fill NOS. 9) City garage (`garage`, `hhDrive`). 10) Beach, river, bridge, airport (`land`, walls in `WALLS`). Jobs start by stopping in a ring. The new things use their own random numbers, so streets and stars stay where they were. Up to about 50% more drawing in the busiest High scenes: watch the tablet. Tests: `life1` to `life4` (need `lib.js`), `roam_robot`, `cost2`.
- REAL LOOK (January 1, 2027, Ensar: "you still kept everything extremely blocky, I want them realistic like my car"). `real.js`, put inside `world.js` at `/*REAL*/` by `fix.py`, replaces the old simple shapes with the same names. One material `MT.real` draws brick, plaster, roof tiles, stone, windows with rooms behind the glass, shop windows and signs (kinds 0 to 15, see the list in the file). Trees, bushes and palms are made of leaf pictures (`MT.leaf`). No picture files: everything is drawn by code when the game starts, +0.02 MB. People (`folk` in `life.js`) are one smooth body with knees, elbows, face and hair, moved by the shader. New ramps, bridge, planes, terminal, tower, hangars, garage, sidewalks, sand, traffic lights, benches, bins, hydrants, planters. Mountains and clouds go all the way around now.
- BUGS FIXED the same day: the river wall crossed the end of the bridge; the ramp sides stuck out of the ramp; cut-off mountains when you looked back; the car's shadow was under the pavement; on Low some trees were invisible but still hit you; a slow start lowered the graphics for the whole run (now they go up again when the game is fast, and Low has smoother edges); police that had never reached you gave up after 7 s; stuck city cars drove through each other (rarer now); mission 6 needs 3 close passes instead of 5. Tests: `bugs` (strange orders, garage, stars, ramps), `caps` (no invisible models), `look` (pictures of any place: city, quality, "x,y,angle").
- POLICE 2 (January 1, 2027, Ensar: "we should also give police cars, with sirens. Give siren sounds also"; in his picture the police were only a far red dot). `police.js`: light bar with flashing red and blue, light on the road, POLICE on the doors, and a siren made by code (slow wail far away, fast yelp close, `whoop` at the start). New traffic kind `police` in `traffic.js`. Chase (`life.js`): police start right behind you, 2, 3 or 4 cars for level 1, 2, 3, speed is a part of YOUR top speed, they drive beside and in front of you. You win when you are far away for 5 s or stay free for 30 / 40 / 50 s. Stopped for 3 s next to them = busted. Two patrol cars in the city traffic (hitting one starts a chase), and one police car at a time on the highway, most with the siren on. Tests: `pol` pictures, `siren` measures the sound, `near` how close they get, `escape` robot: level 1 got away 6 of 6, level 2 about half, level 3 never (people can do better).
- RUNWAY (January 1, 2027): Ensar wanted the ramp on the runway gone, because the plane that takes off drove through it. Keep the runway (x 600 to 640) empty. Planes only take off, they do not land yet (`fly` in `life.js`).
- RACETRACKS (January 1, 2027, Ensar: "for each map make it bigger and add a racetrack, make it super real, like the city"). `track.js`, put inside `life.js` at `/*TRACK*/` by `fix.py`. New area north of the city (y 398 to 962), so the map is about twice as big. Two ways in: north gate of the city (x 192) and the airport (x 520). Every city has its own track in the table `TRKS` (points `p`, curb colors `c`, gravel `g`, trees `tr`): Sunny Grand Prix, Maple Forest Ring, Ice Mountain Ring, Canyon Speedway, Neon Night Circuit, 4.0 to 5.1 km. Pits, grandstands with people, curbs, gravel, tires, ads (invented names), lights. Everything follows the middle line `TK.p`; `tpos(x,y)` says where you are on it. Stop in the red ring on the start straight: 3 laps against 5 rivals (`gp`, `raceTick` with `job.gp`), prizes $1,500 / $800 / $400 / $100. Free laps are timed too, best lap in `hhLap_<city>`. Grass and gravel are slow (`slow`), on the track the car straightens along the track (`align`). `tests/track_shapes.py` draws and measures a shape (corners need a radius above 17, two parts of a track must be 45 or more apart). Tests: `trk` pictures, `gp` robot races all tracks (a perfect driver wins, a careful one comes 5th or 6th), `north` ways, `stars` (the hidden stars did not move), `polt` police on the track.
- BIG MAP AND GUIDE LINE (January 1, 2027, Ensar: "click on the map and write down where to go, and a line on the road that tells which way to go"). `nav.js`, put inside `life.js` at `/*NAV*/` by `fix.py`. Tap the small map (or key M): the game stops and the big map opens. Tap a spot or write a place (airport, beach, gas, race track, park, star, "3rd and C"; small typing mistakes are OK), then GO. Blue line with arrows on the road, a bar with the next turn, blue line on both maps. A wrong turn finds a new way. Streets: avenues 1st to 7th (west to east), streets A to G (south to north). City streets use the street grid (`streets`, `lanes`), the airport and the racetrack are searched on small squares (`search`), places behind houses with `inner`. Taxi jobs use the line too, races hide it. `paint(x)` in `roam.js` draws the map for both maps. Tests: `nav_ways` (about 250 ways in each city), `navbot` (robot drives along the line to 6 places), `navui` (fingers, typing, 3 screen sizes), `navpic` pictures.
- ON FOOT (January 1, 2027, Ensar: "players should have the option to get out of the car and walk around and do different stuff like buy guns, do missions like bank heists"). Plan in 4 steps, each one playable: 1) get out and walk (DONE), 2) shops, 3) guns, health, police on foot, 4) bank heist. He said realistic guns are fine, no blood. `foot.js`, put after `life.js` at `/*LIFE*/` by `fix.py`. `FOOT.on` = walking, `FOOT.ride` = a car that is not yours, `FOOT.own` = where your own car stands. On foot `pos` is the hero, so traffic, map, police and the blue line follow him. The hero: one `SkinnedMesh` drawn by code (`geo`, `atlas`, 17 bones in `B`, 1.80 m tall times `SC` .68), moved by `pose` (walk, run, jump, the lower foot always stands on the ground). Buttons GET OUT, MY CAR / GET IN / TAKE CAR, JUMP, walking circle, drag the screen to look (keys: E, Space, Shift, W A S D). Parked cars can be taken (30% chance that the police come), left cars stay, the city garage gives your own car back. Police: caught after 3 s next to a police car, safe between the houses. Parked cars are empty inside now (`insides[4]`, `[5]` = only you). Tests: `footplay` (22 checks on 3 screens), `footcost` (long walk in all 5 cities), `foot`, `footclose` pictures.
- STEERING OF ALL CARS (January 1, 2027, Ensar: the tires and steering wheels of the other cars do not turn, and he can not see the inside of a car he took). `traffic.js`: `steer(o,angle,speed)` turns the front tires (both are one piece, pushed slanted in `turned`, no extra drawing), the steering wheel and the driver's arms (`armTurn`, 10 moving pieces shared by all cars, `steerTurn` in `people.js`). `follow(c,dt)` finds the angle from the way a car drives: city traffic, police, race rivals; on the highway `spin` does it in lane changes. Taken cars: eye button works (`hhRideIn`, `people(o,who,arms)`, `cabin` = brighter inside, no paint behind the dashboard), eye, gauge and mirror places come from `info` (`DASH` in `tin.js`). Tests: `steernum` numbers, `steerpic` and `ridepic` pictures.
- EIGHT WISHES (January 1, 2027, evening, all from one message of Ensar). 1) TURN SIGNALS: Q left, E right, buttons on the screen, they go off after the turn (`ctl.js`; lamps of all cars `TR.blink`, traffic plans its turn early with `plan` in `roam.js`). F = get in and out now (was E). 2) CONTROLS: `keys.js` is the first script on the page and turns the player's key into the key the game listens to (`hhKeys`, saved in `hhKeys`, `hhPad`); `ctl.js` has the page (Settings > Controls, Pause > Controls), controllers (`padTick`, also in menus) and the editor that moves, resizes and fades the screen buttons (saved in `hhTouch`, apart for sideways and upright). 3) HYPER GT inside: for `HY` every `box` is a smooth pebble and every `grid` a soft sheet (`cabin.js`). 4) PULL OUT: on foot next to a car in the traffic, all kinds, also bus and truck, not motorbikes (`startPull`, `pullTick` in `foot.js`, `eject` in `life.js`); police come often, always for a police car; HORN in a police car = siren. Own inside for every kind: `extras`, `WST` in `tin.js`. 5) CHARACTER: `avatar.js` (pictures, `OPT` = all choices), shapes in `geo` in `foot.js`, page `charpage.js`, saved in `hhLook`. 6) RACE LEVELS `LEVEL` in `race.js`: easy and normal make mistakes (`oops`), hard is perfect, prize x0.5 / x1 / x2, menu `raceMenu`. 7) STREET RACE: walls and closed streets with arrows (`closeStreets`), no traffic inside. 8) NEXT TURN in races with meters (`bend`, `raceWay` in `nav.js`). Tests: `ctl` (29 checks on 3 screens), `races`, `pull`, `char`, `phonepic`, `hy`.
- STEERING WHEEL 360 (January 1, 2027, Ensar: "make the steering wheel turn 360 degrees and the bots and tires"). Holding left or right turns the wheel one whole turn (`wh` in `drive.js`), same for taken cars and bots (`steer` with `full` in `traffic.js`). Hands move hand over hand: `hhGrip` in `keys.js`, own cars `grip` in `sport.js`, others `steerTurn` in `people.js`. Front tires turn up to 38 degrees in the city (was 29), 15 on the highway. How the car drives did not change. The get in / get out button shows its key (F) when you play with a keyboard. Test: `wheel360`.
- HANDS AND GAUGE (January 1, 2027, Ensar: signal on the speedometer behind the wheel, MPH, smooth hands like in real life, wheel a little slower). Closed hands with fingers around the rim: `hhFist` in `keys.js`, for all cars. `hhGrip`: one hand lets go while the other one holds. One whole turn takes about 1.2 s (`wv`, limit 6 in `drive.js`; other cars `wa` in `traffic.js`), the tires have their own smooth movement (`tw`). Gauge `draw` in `sport.js`: big MPH, KM/H under it, gear, green arrows that blink with the turn signal (`hhDash.sig`, `hhDash.lit`, set in `ctl.js`). Tests: `handpic` pictures step by step, `wheeltime` numbers, `drive15`.
- MOTORBIKES (January 1, 2027, evening, Ensar: "steal a bike/motorcycle"). On foot next to a rider in the traffic (TAKE THE BIKE) or a parked bike (TAKE BIKE). `TR.make('bike',color,v,true)` = the same bike without the rider, `bare` in `foot.js` swaps them. His own character sits on it: `mount` and `reach` (arms and legs find the handlebar and pegs, places come from `rider` in `people.js`). Leans into turns, own rider view, top speed 212 / 168 / 112.
- TOUGHER POLICE (Ensar: "harder the longer you escape, like helicopter / SWAT, escape for 40-60 seconds or get far away"). `NEED` = 40 / 50 / 60 s for level 1 / 2 / 3, or far away for 5 s (not while the helicopter is close). The chase grows: 12 s helicopter (`heli.js`, at `/*HELI*/` in `life.js`), 18 s one more car (level 2 and 3), 26 s SWAT vans (30 s on level 1, `cop` 5 and 6). Level 1 and 2 SWAT stays behind, level 3 also blocks in front.
- JAIL (Ensar: "60 seconds, 30 more every time, reset when someone leaves the game, tasks to escape"). `jail.js` after `foot.js`. Busted = fine and `JAIL.send()`. The jail is a real room 300 above the city (the city is hidden), light is painted into the walls once (`bake`), walls in `WL`. Time 60 + 30 per time (`times`, back to 0 in `forget` when you go home or close the game). Escape: lockpick (first time under the toilet, later toilet, bed or poster), pick the lock (tap in the green part 3 times), keycard from the sleeping guard (walk slowly), alarm in the storage room, gate, EXIT: +$500, 7 s later police level 1. The guard sees what his yellow light shows; caught = back to the cell, +10 s, the lockpick stays. Tests: `jail` (robot escapes with real walking, 21 checks, tablet and `phone`), `jailpic`, `jailmem`, `bike`, `bikepose`, `copspic`, `helipic`, `escape`.
- MORE PARKED BIKES (January 1, 2027, Ensar: "I barely see any motorcycles on the side parked"). `bikeSlots` in `life.js`: groups of 1 to 3, parked at an angle, on most sides of a block, own places 16 to 31 in `park` (`bk`), 6 / 12 / 16 at a time for Low / Medium / High. About 5 times more than before (23 instead of 3 to 5 in 540 m on High). Test: `parkbikes`.
- BIKE HANDLEBARS AND FIRST PERSON (January 1, 2027, Ensar: "make the first person better, make the handlebars move when I turn, realistic, really good"). The bike you ride is built with `TR.make('bike',color,v,2)`: `bikeFront` in `people.js` makes fork, wheel, handlebar, grips, levers, cables, mirrors, light and gauge as one piece that turns around the steering axis (`U.front`, `bikeTurn` in `traffic.js`). `foot.js`: `bars` = angle (far when slow, little when fast), `mount` = pose and closed hands (`hhFist`), `arms` = the arms follow the grips. Mirrors show the real road behind you (not on Low). Round clock `face` in `sport.js`, big speed dial is hidden in this view (`bike1`). The head stays half upright in a lean (`drive.js`). Tests: `bikebar`, `bikeside` pictures, `bikemem` (hands stay on the bar, clothes, jail, memory).
- BIKE PARKING (January 1, 2027, Ensar sent a picture: "some bikes are out in the open"). Parked bikes stand on the sidewalk now, in blue painted places with a P sign, never on the road: `bays` in `life.js` (made once per city, called at the end of `build` in `roam.js`, all places in `BAY`), `bikeSlots` takes only full places. No car parks in front of them. Test: `pbclose` (all 5 cities: 0 bikes in the road).
- BIKE ENGINE SOUNDS (January 1, 2027, Ensar: "give each bike their own custom engine sound, not the sound of the players' cars"). Seven engines `b0` to `b6` in `CAR` in `sound.js`, one for each bike model (`userData.bike.v`): 0 four cylinders, 1 uneven four, 2 three cylinders, 3 race V-twin, 4 soft cruiser, 5 loud cruiser with pops, 6 scooter without gears (`cvt` in `hhBox`). `at` = when the cylinders fire, `len` = length of a bang. Starter sound `start` when you get on. Taken CARS still use the sound of your own car. Tests: `bikesnd` (records wav), `bikesnd.py` (measures), `bikelive` (right engine in the real game).
- Last build (January 1, 2027, eighteenth): bike engine sounds. Tests `bikesnd`, `bikelive`, `bikemem`, `bugs`, `ctl`, `safe` passed.
- Build before that (January 1, 2027, seventeenth): bike parking. Tests `pbclose`, `parkbikes`, `takepark`, `footplay`, `races`, `bugs` passed.
- Older build (January 1, 2027, sixteenth): handlebars. Tests `bikemem`, `footplay`, `bugs`, `takepark`, `steernum`, `ctl`, `small`, `jail` passed.
- Older build (January 1, 2027, fifteenth): more parked bikes. Tests `parkbikes`, `footplay`, `bugs`, `takepark`, `races` passed.
- Older build (January 1, 2027, fourteenth): bikes, jail, police. Tests `jail`, `jailmem`, `bike`, `footplay`, `bugs`, `small`, `ctl`, `races`, `pull`, `takepark` passed. `escape` robot: level 1 is hard for it, levels 2 and 3 it always loses (people can do better).
- Older build (January 1, 2027, thirteenth): hands and gauge. Tests `handpic`, `wheeltime`, `wheel360`, `steernum`, `ridepic`, `bugs`, `footplay`, `ctl`, `small`, `pull`, `drive15` passed.
- Older build (January 1, 2027, twelfth): steering wheel 360. Tests `wheel360`, `steernum`, `ridepic`, `steerpic`, `bugs`, `footplay`, `small`, `safe`, `takepark` passed.
- Older build (January 1, 2027, eleventh): eight wishes. Tests `ctl`, `races`, `pull`, `char`, `footplay`, `bugs`, `small`, `safe`, `steer`, `steernum`, `takepark`, `missions` (the robot missed mission 3), `drivebot`, `escape`, `gp` passed; `navbot` reached 11 of 12 places (Sunny City garage: the robot hits a street lamp next to the blue line and cannot reverse).
- Older build (January 1, 2027, tenth): steering of all cars. Tests `steernum`, `footplay`, `takepark`, `bugs`, `escape`, `polt` passed.
- Older build (January 1, 2027, ninth): on foot, the hidden stars are back in their old places (a small random-number mistake in `roam.js`). Tests `footplay`, `takepark` (27 of 27 parked cars drive away), `bugs`, `stars` passed.
- Older build (January 1, 2027, eighth): on foot. Tests `footplay`, `footcost`, `bugs`, `life1`, `life4`, `corner`, `small`, `safe`, `steer`, `escape`, `gp`, `navbot` passed.
- Older build (January 1, 2027, seventh): big map and guide line. Tests `nav_ways`, `navbot`, `navui`, `bugs`, `life1`, `life4`, `gp`, `small`, `corner`, `escape`, `roam_robot` passed.
- Older build (January 1, 2027, sixth): racetracks. Tests `gp`, `north`, `stars`, `caps`, `polt`, `bugs`, `roam_robot` (4 cities), `corner`, `safe`, `small`, `locked`, `steer`, `escape` passed.
- Older build (January 1, 2027, fifth): runway without the ramp. Tests `bugs`, `plane` passed.
- Older build (January 1, 2027, fourth): police. Tests `bugs`, `pol`, `siren`, `near`, `escape`, `safe`, `small`, `locked`, `steer`, `missions`, `roam_robot` (2 cities) passed.
- Older build (January 1, 2027, third): real look. Tests `bugs`, `caps` (High and Low), `life3`, `roam_robot` in all 5 cities, `corner`, `angle`, `safe`, `small`, `board`, `steer`, `locked`, `missions`, `hitch` passed (the robot still fails mission 6).
- Older build (January 1, 2027, second): city life. Tests `life1` to `life4`, `roam_robot` in all 5 cities, `corner`, `angle`, `safe`, `small`, `board`, `steer`, `locked`, `missions` passed (mission 6 is still too hard for the robot).
- Older build (January 1, 2027): small file. Tests `same`, `locked`, `safe`, `small`, `board`, `steer` passed.
- Older build (December 31, eighth): city camera and turning. Tests `angle`, `corner`, `safe`, `small`, `steer`, `roam_robot` (3 cities) passed.
- Older build (December 31, seventh): city turning. Tests `corner`, `safe`, `small`, `roam_robot` (2 cities) passed.
- Older build (December 31, sixth): Free Roam 2. Tests `safe`, `small`, `board`, `steer`, `missions` (1 and boss), `roam_robot` in all 5 cities passed.
- Older build (December 31, fifth): modes, missions, Free Roam. Tests `safe`, `small`, `board`, `arm`, `steer`, `save`, `maps`, `missions`, `roam_robot` passed.
- Older build (December 31, fourth): real speed. Tests `steer`, `safe`, `small`, `arm`, `drivebot` passed.
- Older build (December 31, third): graphics 2.0. Tests `safe`, `small`, `board`, `arm`, `steer`, `acc2`, `save`, `pay`, `maps`, `hq` passed.
- Older build (December 31): all 10 bugs from the big test fixed, own layout for sideways phones. Tests `safe`, `board`, `small`, `keep`, `phone`, `steer` passed.
- Older build (December 28): all tests in the list passed, except `ov`, `hc` and `me3`, which were not run.

## Ideas offered, not started

1. Free repair once per run with a practice ad, and a slower rising damage price
2. World leaderboard (needs an online service, for example Google Play Games)
3. Real ads for Google Play (the fake ad is gone, the spin is free for runs with 200 score or more)
4. Heavy Hauler in black; more detailed materials in the garage and on cars
5. Rename NOS to NITRO before Google Play, because NOS is a brand name
6. Package it for Google Play

## Realistic car (28 December 2026)
The code for the **Hustle GT** pictures is in `realistic_car/` on `workshop`. It is NOT in the game. Read `realistic_car/README.md` first.

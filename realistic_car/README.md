# Hustle GT - realistic car (pictures only, NOT in the game)

Brand: Highway Hustle. Everything here is made with code.

The scripts expect this folder at `/home/claude/real`.

    pip install mitsuba numpy scipy scikit-image opencv-python pillow pyoidn tbb
    mkdir -p m b
    gcc -O3 -march=native -ffast-math -shared -fPIC body.c -o body.so -lm
    python3 brand.py        # logo and letters
    python3 screens.py      # screens, leather, carbon
    python3 env.py          # evening highway outside
    python3 mk.py           # makes build2.py from build.py
    python3 build2.py       # outside of the car (about 3 minutes)
    python3 interior.py     # inside of the car
    python3 doorrim.py      # edge of the open door
    python3 shot2.py 1920 96 g_door door      # one picture: width, quality, name, view
    python3 fin2.py g_door g_door.png 1.6     # clean it up and save

Views: hero, rear, door, cabin, seats, wheel, nose.
Too heavy for the game. The game needs a much lighter version.

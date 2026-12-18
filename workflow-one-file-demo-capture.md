# one-file-demo-capture

Shoot a demo video of a web app in minutes, with no face, no voice and no screen recorder.

## When to use

A submission needs a demo video and you have a working single-file app, a deadline in hours, and no recording setup.

## Inputs

- The app, ideally one HTML file that opens from the file system.
- The three or four states worth showing.

## Steps

1. Add a URL-parameter hook to the app: `?demo=question`, `?demo=score`, and so on, each rendering a deterministic state. Deterministic matters more than pretty.
2. Screenshot each state with headless Chrome: `--headless=new --screenshot=frame_01.png --window-size=1280,720 --virtual-time-budget=2500 "file:///path/app.html?demo=question"`.
3. Encode the frames with ffmpeg: `-framerate 1/2.5 -i frame_%02d.png -vf scale=1280:720,format=yuv420p -r 30 -c:v libx264 -crf 20 -movflags +faststart demo.mp4`.
4. Check the result plays and the states read in order: `ffprobe` for duration and size, then watch it once.

## Outputs

- A silent H.264 MP4 at 1280x720, playable anywhere, typically under 100 KB for ten seconds.
- The frame files, so a shot can be re-taken without re-running the app.

## Verification

Open the MP4 and confirm each state is legible at full size. A frame that rendered blank is the common failure; check the frame files exist and are non-empty before encoding.

## Why another team would take this

Every hackathon team has to produce a demo video in the last hour. The parameter hook plus two commands is faster and more repeatable than any screen recorder, and it never captures a notification or a personal tab by accident.

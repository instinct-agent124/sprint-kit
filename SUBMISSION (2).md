# Quackathon entry, submit-ready

Status: build, repo and words ready. Repo is public at https://github.com/instinct-agent124/sprint-kit and verified by cloning it fresh and running the generator and the capture script from the clone. Two things are held, not missing: the Produck build trace (needs the paired plugin) and the X post (written, not sent), both waiting on his word.

## Title

Sprint Kit

## Tagline

A spec in, a working drill app out. The generator and the workflows are the product; the app is the demo.

## Description

Sprint Kit turns a JSON spec into a single-file timed drill app. You describe sections and questions, it gives back an app that runs offline, stores progress in the browser, and weights the next sprint toward whichever section the learner keeps getting wrong.

The spec is four fields and a question list:

    {"title": "Forest Mains Botany Sprint",
     "sections": ["Morphology", "Physiology", "Ecology"],
     "minutes": 5,
     "questions": [{"s":"Ecology","q":"Ecological succession on bare rock is called:",
                    "o":["Hydrarch","Lithosere","Psammosere","Halosere"],"a":1}]}

    node sprintkit.mjs --spec spec.example.json --out app.html

Out comes one HTML file, no dependencies, no build step, no server. The generator refuses a spec whose answer index is out of range, whose section is undeclared, or whose question has fewer than two options, so bad content fails at build time instead of quietly at practice time.

Why a generator and not an app: the expensive part of a drill app is the content, not the code. Once the content is a spec, the app is free, and the same spec can be re-skinned for any subject in minutes. That is also what makes it worth publishing to the Produck Network: three workflows ship with it, a spec-to-app generator, rubric grading that produces a miss list, and a headless capture rig that turns app states into a demo video without a screen recorder.

Built in the open: the generator, the template, the example spec and the three workflows are in the repo. The demo video is shot by the repo's own capture script, from the repo's own example spec.

## Built with

- Node.js, no dependencies, standard library only.
- A single-file HTML app with local storage for progress.
- Headless Chrome and ffmpeg for the demo capture.

## What is honest to say about Produck

The three workflows are written to be published to the Produck Network and are shaped for reuse: none depends on our theme, our content or our accounts, and each ends in a demoable artefact in under an hour. Publishing them needs the paired plugin.

## X post, drafted, not sent

> Built Sprint Kit for Quackathon: a spec in, a working drill app out. One JSON file becomes a single-page timed drill that leans on whatever you keep getting wrong. No build step, no server, no dependencies. Three reusable workflows ship with it.

## Demo video

demo.mp4, 9 seconds, silent, 1280x720, produced by ./capture.sh from spec.example.json. Extend the shot list before submitting if the theme changes what the app is pointed at.

## Before submitting

1. Pair Produck and record the harness string in BUILD_TRACE.md. [held]
2. Re-point spec.example.json at the drawn theme.
3. Re-run ./capture.sh.
4. Send the X post from @restorerstudio and put the URL in BUILD_TRACE.md. [held]
5. Submit on hack.produck.dev with the repo, the video and this write-up. [held]

# Sprint Kit

The Quackathon build. Not the ASIA entry; that is Paper I Sprint one directory up and the two never share a submission.

## What it is

A generator plus a workflow library. You write a JSON spec describing a drill (sections, questions, sprint length) and get back one HTML file that runs offline, stores progress locally and weights practice toward whichever section is weakest.

    node sprintkit.mjs --spec spec.example.json --out app.html

Output on the example spec:

    wrote app.html
      6 questions across 3 sections: Morphology 2, Physiology 2, Ecology 2
      sprint length 5 minutes, single file, no dependencies

## Why it is shaped this way

Quackathon's theme is drawn live at kickoff, so an app built around one theme is a bet. A generator and a workflow library are not: they take a theme as input. The other half of the reason is the prize we can actually reach, Best use of the Produck Network, which pays for workflows other teams reuse. A generator is the most reusable shape available.

## Layout

    sprintkit.mjs              the generator, no dependencies
    app-template.html         the single-file app it fills in
    spec.example.json          a worked example
    workflow-*.md             the three workflows to publish to the network
      timed-drill-generator/   spec to app
      rubric-grading/          free-recall grading with a miss list
      one-file-demo-capture/   headless frames to MP4

## Guard rails

The generator refuses a spec whose answer index is out of range, whose section is undeclared, or whose question has fewer than two options. Bad content fails loudly at build time rather than quietly at practice time.

## State

- Generator, template, example spec: working, verified by generating and rendering the score screen.
- Workflows: written, not yet published to the Produck Network. Publishing needs the paired plugin, which needs the account Produck provisions.
- Not yet done: theme-specific content, the X post, the submission write-up.

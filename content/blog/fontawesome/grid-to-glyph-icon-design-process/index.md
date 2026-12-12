---
title: 'Introducing Grid to Glyph: Watch Us Build an Icon from Scratch'
authors:
  - name: Font Awesome
date: 2026-12-10T21:18:07.000Z
metadata:
  uuid: 11ty/import::atom::https://blog.fontawesome.com/grid-to-glyph-icon-design-process/
  type: atom
  url: https://blog.fontawesome.com/grid-to-glyph-icon-design-process/
  importHash: 2d4eacb48cf26a12
---
The code is more what you’d call guidelines than actual rules.

Did you know that Font Awesome has more than 30,000 icons in its core library? It’s true. And with all those icons, you’d think one of them would be a ladder, but no.

So we fixed that, and captured the process in a new video. Just for you. Ta-da!

Say hello to **Grid to Glyph**, a new video series where Font Awesome designers open up their design files and show you how the <s>sausage</s> icon actually gets made. In the first episode, designer Noah Jacobus starts with a blank 20×20 canvas in Figma, builds a brand-new ladder icon, and carries it across every style in our Classic and Sharp families.

<iframe loading="lazy" class="youtube-player" title="YouTube video player" width="720" height="405" src="https://www.youtube.com/embed/M0Hk0zNoD0Y?version=3&amp;rel=1&amp;showsearch=0&amp;showinfo=1&amp;iv_load_policy=1&amp;fs=1&amp;hl=en-US&amp;autohide=2&amp;wmode=transparent" allowfullscreen="true" style="border:0;" sandbox="allow-scripts allow-same-origin allow-popups allow-presentation allow-popups-to-escape-sandbox"></iframe>

It’s about 20 minutes, and well worth a peek. But if you want a preview of what you’ll pick up, here are a few of our favorite lessons.

## **It starts with 16 boxes**

Every core icon starts as a grid of 16 frames, one for each style across Classic and Sharp: Solid, Regular, Light, Thin, and their Duotone counterparts. Each one is a 20×20 square, which doubles as the icon’s SVG viewBox. Laying them all out up front means no style gets forgotten along the way.

![A grid of boxes showing various Font Awesome Core styles, organized into  columns by Classic and Sharp.](-0iR-IJoxc-1440-FNQNYrsRcHzp.png)

## **Key shapes keep 30,000 icons in harmony**

Inside each frame sit what we call key shapes: a circle, a square, and vertical and horizontal rectangles. Most icons are built from those same basic forms, so the key shapes act as a guide for visual weight. The square, for example, sits slightly inset from the circle because its corners poke out farther.

<video height="1000" style="aspect-ratio: auto 1920 / 1000;" width="1920" data-wp-init="callbacks.stopAutoplay" data-wp-interactive="core/video" autoplay="" loop="" muted="" src="fa-g2g-key-shapes-4v3Q3eOFUf9w-moKoU6Ak1OTJ.mp4" playsinline=""></video>

As it turns out, a ladder doesn’t play nice here. When you break it down, a stepladder is really a triangle, which leaves a lot of empty space next to a rectangle. That’s what the extra padding around each frame is for. It gives the designer room to stretch past the key shapes when it helps the icon feel as dense as its neighbors.

## **Squint at it. Seriously.**

One of Noah’s favorite checks: zoom way out and blur your eyes. Icons turn into little blobs, and you can tell right away if one feels heavier or lighter than the rest.

## **Design for every screen, not just yours**

High-density displays are everywhere, but not everyone has one. For example, public libraries, schools, and sometimes folks who don’t care about the latest and greatest are perfectly happy with the computer they’ve got. Figma’s pixel preview shows how an icon renders at actual size on a standard display, which keeps it working for as many people as possible.

![A large, pixellated view of a ladder icon](bqWJgJDBS7-1440-HuohLsCs7fl4.png)

## **Clear over clever**

To stabilize the ladder’s back leg, Noah borrows a single rung and leaves out the rest, even though a real ladder would have more. Extra detail would be “more technically correct,” but it would muddy the shape. As Noah puts it, you always want to be clear over clever. Knowing your own rules is what tells you where you can bend them.

## **Same ladder, different rulebook**

Each family brings its own constraints. Classic uses 2px strokes with rounded caps, plus 1.5px of separation where shapes overlap. (Watch for the trick where Noah fattens a stroke to 5px and uses it to cut a clean gap.) Sharp switches to squared-off caps, and since a ladder floating in midair isn’t one you’d want to climb, Noah gives it a baseline to stand on. Duotone is the easy one: drop the back layer’s opacity and our build system knows it’s the secondary layer.

## **Watch the whole thing**

There’s a lot more in the full episode, including booleans, outline mode, and a homemade workaround for Figma’s missing path-extension tool. And by the end, you’ll have a lovely set of ladder icons ready for your next home renovation project.

[Watch Grid to Glyph, Episode 1 on YouTube](https://www.youtube.com/watch?v=_u1Qhl_I5cs)

## **Got an icon we’re missing?**

The ladder took a while, but we finally got to it. If there’s an icon you’ve been waiting on, [request it on GitHub](https://claude.ai/chat/link). It might just end up on a future episode of Grid to Glyph. And if you want to go deeper on how we design icons, check out our [Designing Icons series](https://claude.ai/chat/link) here on Blog Awesome.

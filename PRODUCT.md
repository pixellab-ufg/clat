# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: literacy teachers and literacy professionals** (Brazil, Portuguese first). They run "sondagens" (early-writing assessments) one child at a time and want to see how each child writes and reads back what they wrote. They use the CLAT Pro app.
- **Secondary: mothers, fathers and guardians** of children aged roughly 4 to 7. They install the CLAT app on a phone or tablet, authorize the child's use, and sit with the child while the activity runs.
- The website also serves people checking the research behind the apps (publications, ethics approval), but the homepage speaks to teachers and guardians first.

## Product Purpose

CLAT and CLAT Pro move early-writing assessment from pencil and paper to tablets and phones. The teacher creates the activity in CLAT Pro; the child does it in CLAT with a guardian; the teacher reviews the child's handwriting and reading. Success for the homepage: a teacher understands that CLAT Pro is where to start and installs it; a guardian understands that their part is to authorize and sit with the child in CLAT.

## Positioning

The apps record not only what the child wrote but how: the handwriting stroke, the child's voice reading it aloud, and the finger touching each part of the word while reading (the paper practice of "ondinhas" under the syllables, made digital). Activities use the teacher's own recorded voice and pictures. Built in a doctoral research project at the Universidade Federal de Goiás (PixelLab, Instituto de Informática), free to use (confirmed by the author), nonprofit, no ads.

## Operating Context

How it works, confirmed from the app code (December 2026). The site shows three short steps per audience:

- **Teacher, CLAT Pro:** sign in with Google and register each child with the guardian's e-mail; create an activity (a dictation with the teacher's own voice and pictures, or a thematic writing prompt) and choose the children and start date; follow the results (handwriting, reading audio, PDF report, written assessment).
- **Guardian with the child, CLAT:** sign in with the Google account whose e-mail the teacher registered and authorize the child's use (the app saves an authorization PDF); the child hears the teacher's voice and writes with a finger or stylus; the child reads aloud touching what they wrote, and the result goes back to the teacher.

## Capabilities and Constraints

- Both apps are Android only (Google Play). No iOS version.
- Sign-in is Google only, in both apps.
- There is no class ("turma") entity: children are individual records. Never describe classes.
- The child code exists but is internal: never mention it on the site.
- Activity types offered in CLAT Pro: "sessão de ditado" and "escrita temática".
- Support e-mail: clat.suporte@gmail.com (the only correct address).
- The site is a static site on GitHub Pages (pixellab-ufg.github.io/clat): HTML, CSS, Bootstrap 4, small vanilla JS, PT/EN toggle in js/traducao.js. There is no contact form: the page lists the support and advisor e-mails.

## Brand Commitments

- Logo: "CLAT" in rounded marker letters, C pink #e0114f, L orange #ef6c00 (ending in a pencil tip), A blue #0277bd, T green #1b8406. CLAT Pro's icon is orange; CLAT's icon is blue.
- The user asked (December 2026) for the whole page to be colorful in these brand colors, saturated, childlike, with generous breathing room and little text. Feeling: "brincadeira séria", playful and childlike, with the UFG research credibility visible from the start.
- CLAT Pro is the primary app and the first call to action; the CLAT child app never gets equal weight.
- Illustration: the risograph "ditado em papel" (variant A2, Figma file UgiRqvk4kC3DS2XrFGvOTS, frames 7:2 and 9:2), exported as three scenes, images/ditado-cena-1..3.webp.

## Evidence on Hand

- Doctoral thesis (UFG, defended 21 Dec 2022), 8 publications, Luiz Fernando Award (WebMedia 2020), press coverage (8 items), videos: project intro (YouTube j5WT5cZulZc), CLAT Pro intro (Lypk4rm9GGA), talks.
- Ethics: CEP/UFG parecer 3.914.923, CAAE 27555419.2.0000.5083.
- Research numbers: 104 literacy professionals and 119 guardians surveyed in 2020; school evaluation with 92 children and six teachers in seven classes at three institutions.
- Team photos and partner logos in images/.
- Absent: testimonials, usage numbers, download counts. Do not invent them.

## Product Principles

1. CLAT Pro first: every path starts with the teacher.
2. Show the mechanism (writing plus reading aloud) rather than describe it.
3. Say little: short sentences, one idea each.
4. Trust is visible: nonprofit, no ads, ethics approval and privacy within reach.
5. Never claim more than the apps do.

## Accessibility & Inclusion

Portuguese first, English toggle. WCAG AA contrast, keyboard focus visible, reduced-motion respected, touch targets usable on phones. Guardians may have low digital literacy and use phones.

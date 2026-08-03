# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project status

This repository currently contains no code — only a reference video
(`WhatsApp Video 2026-08-02 at 19.03.12.mp4`). The goal is to build a one-page
wedding "Save the Date" landing site, recreating the design shown in that
video. Stack, build tooling, and file layout are not yet decided; once the
project is scaffolded, this file should be updated with real build/lint/test
commands and an architecture overview.

## Reference material

`WhatsApp Video 2026-08-02 at 19.03.12.mp4` is a TikTok recording
(@maison.paper.studio) showing a Canva-based digital save-the-date being
scrolled through on a phone. It is the design source of truth for this
project — re-extract frames from it (e.g. with `ffmpeg -vf fps=1`) if the
visual details below need to be re-checked.

### Design extracted from the video

- **Palette**: dark maroon/burgundy background (~#4a1518–#6b1f24), cream/white
  body text (~#f5ede0), script headings in a lighter cream/gold tone.
- **Typography**: condensed uppercase sans-serif with wide letter-spacing for
  small labels ("WE ARE GETTING MARRIED!", "SATURDAY, JULY 27, 2028"); an
  elegant script face for names and section titles ("Julia & Charles",
  "Save the Date", "Details").
- **Layout**: single vertical-scroll page, mobile-first (~9:16 phone frame in
  the source), sections in this order:
  1. **Hero** — announcement label, couple's names, framed photobooth-strip
     photo, "Save the Date" script + date.
  2. **Venue** — venue name in large script, date, a scrapbook-style collage
     (save-the-date card, polaroid photo, photo strip, handwritten-style note).
  3. **Countdown** — "WE HOPE YOU CAN JOIN US IN..." + a live countdown
     (months / days / hours / minutes / seconds) to the wedding date.
  4. **CTA** — "FORMAL INVITATION TO FOLLOW..." copy + a "SHARE YOUR ADDRESS"
     button linking to the details form.
  5. **Footer** — black-and-white couple photo + names in script.
  6. **Details form/section** — "< GO BACK" nav, "Details" script heading,
     explanatory copy with an RSVP-by date, and a form (full name, mailing
     address, additional notes) that shows a "Response saved" confirmation.

### Form backend requirement

The Details form must write submissions into a Google Sheet (xlsx) in the
project owner's Google Drive. The Google Drive MCP connector is not
authorized in this environment, so the integration will need to go through
something like a Google Apps Script Web App (or equivalent webhook) acting as
the bridge between the form and the Sheet — this is not yet implemented.

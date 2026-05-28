# harptos-calendar-miro

A Miro plugin-style web app for creating timeline cards with the DnD Harptos calendar (instead of Gregorian labels).

## What it does

- Accepts an event title, start date, end date, and DR year.
- Converts Gregorian dates into Harptos dates (including festival days like Midwinter, Greengrass, and leap-year Shieldmeet).
- Creates a Miro card containing a Harptos-formatted date range.

## Local validation

```bash
npm test
```

## Running in Miro

1. Host this repository as static files (for example with a simple static server).
2. In Miro Developer settings, create a private app and set the plugin URL to `index.html`.
3. Open the app in Miro and submit the form to create a Harptos timeline card.

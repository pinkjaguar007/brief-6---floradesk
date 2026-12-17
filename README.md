# FloraDesk

A small plant nursery inventory that I built to practise JavaScript. It started as a school brief and I kept polishing it until it felt like a tool I would actually use in a shop.

![FloraDesk inventory page](screenshot.png)

## Live demo

**[pinkjaguar007.github.io/brief-6---floradesk](https://pinkjaguar007.github.io/brief-6---floradesk/)**

## What it does

- Shows 120 sample plants in 5 categories.
- Counts plant references still in stock, total units and the value of the inventory.
- Marks plants as **Low stock** (1 to 5 units) or **Out of stock**.
- Searches by common or scientific name (accents are ignored).
- Filters by category and sorts by name, price or quantity.
- Fetches the current weather for the nursery from Open-Meteo.
- Lets you add, edit and delete a plant, with form validation.
- Works on desktop and mobile.

## Built with

- HTML, CSS and plain JavaScript (ES modules)
- [Tailwind CSS](https://tailwindcss.com/) in the browser, so there is no build step
- [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts
- [Open-Meteo](https://open-meteo.com/) for the weather, no API key needed

## Run it locally

The project uses ES modules and `fetch`, so opening `index.html` directly will not work. Start a small server in the project folder:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## How the files fit together

- `index.html` is the page: layout, modal, card template.
- `main.js` holds the plant list and handles the form, search, filters and buttons.
- `api.js` loads `plants.json`.
- `render.js` draws the cards and the stock badges.
- `kpi.js` calculates the three numbers at the top.
- `search.js` searches names.
- `filtre.js` filters by category and sorts the list.
- `validation.js` checks the form fields.
- `weather.js` calls Open-Meteo and writes the weather panel.
- `plants.json` is the sample data.
- `plant-placeholder.svg` is shown when a plant has no photo.

## Data and limitations

This is a front-end demo, not a real shop system. The plants come from `plants.json`, and add, edit and delete only change the page in memory. Refreshing the page brings back the original 120 plants. That keeps the demo simple and safe to share.

The weather panel needs an internet connection. Plant names, categories and care values stay in French because that is how the nursery data was written; the interface is in English.

## Photo credits

The sample photos are loaded from [Unsplash](https://unsplash.com/) and [Pexels](https://www.pexels.com/). Thanks to the photographers who share their work there. If you reuse this project, check the licence of each photo on the original site.

## What I learned

This project helped me get more comfortable with ES modules, array methods like `filter` and `sort`, template elements, form validation and working with a real API. The first version was much rougher. Most of the work in the last pass was about making the page clearer: better spacing, honest stock states and a layout that does not get in the way.

If something looks off or you have an idea, feel free to open an issue.

# Wizarding World (React)

Characters, spells, houses and books from Harry Potter, with search, filters, sorting, favorites and 6 languages.

## Run it

    npm install
    npm run dev

## How it is organised

- `src/App.jsx` - holds the state (useState) and passes it down to the components as props
- `src/components/` - one file for each part of the screen
- `src/api.js` - loads the data files
- `public/data/` - the data, one folder per language
- `public/images/` - character pictures and book covers
- `src/filters.js` - search, filter and sort
- `src/translations.js` - the text in each language
- `src/styles.css` - the design

## React ideas used

- `useState` for things that change (tab, search, page, favorites)
- `useEffect` for loading data, saving to localStorage and drawing the stars
- `useRef` to reach the canvas element
- Props to pass data and functions from `App` to components

## Credits

Data and images from [PotterAPI](https://github.com/fedeperin/potterapi) by fedeperin, MIT license (copy in `public/data/LICENSE`).

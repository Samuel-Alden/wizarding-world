// Gets one list (characters, spells, houses or books) in the chosen language.
// The data lives in public/data, so no outside API is needed.
export async function fetchData(language, category) {
  const response = await fetch(`data/${language}/${category}.json`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return response.json();
}

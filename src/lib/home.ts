// BASE_URL has no trailing slash, and without one an #anchor link reloads the page.
export const home = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/`;

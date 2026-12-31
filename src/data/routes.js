// Keep established live paths where there is a clear matching page.
// Remaining legacy URL decisions are tracked in the private migration checklist.
export const routePaths = {
  "home": "/",
  "new-pools": "/pool-construction/",
  "pool-service": "/service/",
  "automatic-covers": "/automatic-covers/",
  "equipment": "/equipment/",
  "chemicals": "/pool-chemicals/",
  "water-testing": "/pool-water-testing/",
  "water-problems": "/green-cloudy-pool-water/",
  "about-us": "/about-us/",
  "locations": "/locations/",
  "elkhart-store": "/elkhart-store/",
  "granger-store": "/granger-store/",
  "photo-gallery": "/photo-gallery/",
  "seasonal-service": "/service/pool-opening-and-closing-contract/",
  "liner-replacement": "/vinyl-liner-replacement/",
  "pump-repair": "/pool-pump-repair/",
  "filter-repair": "/pool-filter-repair/",
  "heater-repair": "/pool-heater-repair/",
  "town-south-bend": "/pool-installation-south-bend/",
  "town-mishawaka": "/pool-installation-mishawaka/",
  "town-goshen": "/pool-installation-goshen/",
  "town-elkhart-county": "/pool-installation-bristol-middlebury-jimtown/",
  "town-edwardsburg": "/pool-installation-edwardsburg/",
  "town-niles": "/pool-installation-niles/",
  "privacy-policy": "/privacy-policy/",
  "image-use": "/image-license-and-use/",
  "contact": "/contact/"
};

// This informational page was noindex on the original site as well.
export const noindexRoutes = new Set(['image-use']);
export const indexablePaths = Object.entries(routePaths)
  .filter(([route]) => !noindexRoutes.has(route))
  .map(([, path]) => path);

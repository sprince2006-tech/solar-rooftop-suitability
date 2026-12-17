// Addresses of the two backend services.
// Vite can override these with a file named frontend\.env containing VITE_BACKEND_URL=...
export const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

export const ML_SERVICE_URL =
  import.meta.env.VITE_ML_SERVICE_URL || "http://localhost:5001";

// If a service does not answer within this time, the page shows it as offline.
export const REQUEST_TIMEOUT_MS = 3000;

// Study area confirmed on Day 5: the Rajapalayam town core.
export const STUDY_CENTRE = { lat: 9.4426, lng: 77.5539 };

// Corners of the study box: [south-west, north-east] as [latitude, longitude].
export const STUDY_BOUNDS = [
  [9.41, 77.52],
  [9.48, 77.59],
];

export const DEFAULT_ZOOM = 14;
export const MIN_ZOOM = 12;
export const MAX_ZOOM = 19;

// The two map types the user can switch between.
// Each uses its own free tile server and must show its attribution text.
export const BASE_LAYERS = {
  street: {
    label: "Street",
    url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  },
  satellite: {
    label: "Satellite",
    // Esri uses {z}/{y}/{x} order, the reverse of OpenStreetMap.
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: "Tiles &copy; Esri, Maxar, Earthstar Geographics",
    maxZoom: 19,
  },
};
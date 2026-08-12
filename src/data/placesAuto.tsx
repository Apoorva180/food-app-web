// Popular areas in Bengaluru — shown as primary/default location list
export const placesBengaluru = [
  "Koramangala",
  "Indiranagar",
  "Whitefield",
  "Electronic City",
  "Jayanagar",
  "JP Nagar",
  "Marathahalli",
  "BTM Layout",
  "HSR Layout",
  "Bannerghatta Road",
  "Sarjapur Road",
  "Bellandur",
  "Yelahanka",
  "Hebbal",
  "Malleswaram",
  "Rajajinagar",
  "Basavanagudi",
  "Domlur",
  "Lavelle Road",
  "MG Road",
  "Brigade Road",
  "Cunningham Road",
  "Sadashivanagar",
  "RT Nagar",
  "Thanisandra",
  "Nagawara",
  "Banaswadi",
  "CV Raman Nagar",
  "Old Airport Road",
  "Varthur",
];

// Kept for backward compatibility — now maps to Bengaluru North areas
export const placesUdupi = placesBengaluru;

// Bengaluru South/East areas — shown when user is in south Bengaluru
export const placesMangalore = [
  "Electronic City",
  "Bannerghatta Road",
  "JP Nagar",
  "Jayanagar",
  "Basavanagudi",
  "BTM Layout",
  "HSR Layout",
  "Sarjapur Road",
  "Bellandur",
  "Bommanahalli",
  "Hongasandra",
  "Gottigere",
  "Arekere",
  "Hulimavu",
  "Akshayanagar",
];

// These areas currently have no restaurant delivery coverage
export const notAvailable: string[] = [];

// These areas have no brand offers available
export const noBrands: string[] = [];

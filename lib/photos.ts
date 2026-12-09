export type Photo = { src: string; alt: string; position?: string };

// Own landscape photos shown in the opening carousel (3:2 frame).
// Add a third photo here whenever it is available.
export const heroPhotos: Photo[] = [
  { src: "/photos/baloe-puppy-portret-buiten.webp", alt: "Puppy Baloe kijkt opzij tijdens een fotoshoot buiten.", position: "25% 35%" },
  { src: "/photos/baloe-puppy-in-het-gras.webp", alt: "Portret van puppy Baloe in het gras, kijkend naar de camera.", position: "50% 35%" },
];

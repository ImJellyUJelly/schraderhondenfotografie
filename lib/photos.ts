export type Photo = { src: string; alt: string; position?: string };

// Own landscape photos shown in the opening carousel (3:2 frame).
// Add a third photo here whenever it is available.
export const heroPhotos: Photo[] = [
  { src: "/photos/baloe-puppy-portret-buiten.webp", alt: "Baloe kijkt naar rechts tijdens een fotoshoot buiten.", position: "25% 35%" },
  { src: "/photos/baloe-puppy-in-het-gras.webp", alt: "Baloe kijkt recht in de camera, met groen gras op de achtergrond.", position: "50% 35%" },
];

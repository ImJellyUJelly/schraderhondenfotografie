import { Aperture, PawPrint } from "lucide-react";

export default function PhotoPlaceholder({ hero = false }: { hero?: boolean }) {
  return <>
    <div className="placeholder-art" aria-hidden="true"><div className="sun-disc" /><div className="hill hill-back" /><div className="hill hill-front" /><PawPrint className="placeholder-paw" strokeWidth={0.8} /></div>
    <div className="photo-placeholder"><Aperture size={28} strokeWidth={1} aria-hidden="true" /><span>{hero ? "Ruimte voor jouw favoriete foto" : "Jouw foto komt hier"}</span><small>{hero ? "Een eerste blik op de sfeer" : "Eigen werk · binnenkort"}</small></div>
  </>;
}

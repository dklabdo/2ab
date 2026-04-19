import Home from "@/components/Home";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "2AB Import Export et Vente Online",
  description: "Découvrez notre boutique en ligne de produits importés et exportés. Nous proposons une large gamme de produits de qualité à des prix compétitifs. Achetez en toute confiance avec notre service client exceptionnel et notre livraison rapide.",
  // other metadata
};

export default function HomePage() {
  return (
    <>
      <Home />
    </>
  );
}

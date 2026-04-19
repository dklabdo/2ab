import React from "react";
import ShopCategories from "@/components/ShopCategories";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shop Categories | NextCommerce Nextjs E-commerce template",
  description: "Browse all product categories — from electronics to home appliances. Find exactly what you're looking for.",
};

const CategoriesPage = () => {
  return (
    <main>
      <ShopCategories />
    </main>
  );
};

export default CategoriesPage;

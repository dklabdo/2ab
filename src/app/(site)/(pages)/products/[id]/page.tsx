"use client";
import React from "react";
import ProductDetails from "@/components/ProductDetails";
import { use } from "react";

const ProductPage = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = use(params);
  const productId = parseInt(id, 10);

  return (
    <main>
      <ProductDetails productId={productId} />
    </main>
  );
};

export default ProductPage;

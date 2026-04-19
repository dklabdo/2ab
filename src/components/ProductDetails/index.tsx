"use client";
import React, { useState, useEffect } from "react";
import Breadcrumb from "../Common/Breadcrumb";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { addItemToCart } from "@/redux/features/cart-slice";
import { addItemToWishlist } from "@/redux/features/wishlist-slice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import shopData from "../Shop/shopData";

const starSVG = (
  <svg
    className="fill-[#FFA645]"
    width="16"
    height="16"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M16.79 6.72L11.7 5.93L9.39 1.1C9.23 0.76 8.78 0.76 8.61 1.1L6.3 5.96L1.24 6.72C0.87 6.78 0.73 7.26 1.01 7.51L4.7 11.31L3.83 16.62C3.77 16.99 4.13 17.3 4.47 17.07L9.06 14.57L13.61 17.07C13.92 17.24 14.32 16.96 14.23 16.62L13.36 11.31L17.04 7.51C17.27 7.26 17.16 6.78 16.79 6.72Z" fill="" />
  </svg>
);

const ProductDetails = ({ productId }: { productId: number }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [activeColor, setActiveColor] = useState("blue");
  const [quantity, setQuantity] = useState(1);
  const [previewImg, setPreviewImg] = useState(0);
  const [activeTab, setActiveTab] = useState("description");
  const [addedToCart, setAddedToCart] = useState(false);
  const [addedToWishlist, setAddedToWishlist] = useState(false);

  const product: Product | undefined = shopData.find((p) => p.id === productId);

  const relatedProducts = shopData
    .filter((p) => p.id !== productId)
    .slice(0, 4);

  const colors = ["blue", "red", "orange", "green", "#1C274C"];

  const tabs = [
    { id: "description", title: "Description" },
    { id: "additional", title: "Additional Information" },
    { id: "reviews", title: "Reviews" },
  ];

  const discount = product
    ? Math.round(((product.price - product.discountedPrice) / product.price) * 100)
    : 0;

  const handleAddToCart = () => {
    if (!product) return;
    dispatch(addItemToCart({ ...product, quantity }));
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleAddToWishlist = () => {
    if (!product) return;
    dispatch(
      addItemToWishlist({
        ...product,
        status: "available",
        quantity: 1,
      })
    );
    setAddedToWishlist(true);
    setTimeout(() => setAddedToWishlist(false), 2000);
  };

  if (!product) {
    return (
      <>
        <Breadcrumb title="Product Not Found" pages={["products"]} />
        <section className="overflow-hidden py-20 bg-gray-2">
          <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0 text-center">
            <svg
              className="mx-auto mb-6 text-gray-4"
              width="80"
              height="80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="11" cy="11" r="8" strokeWidth="1.5" />
              <path d="m21 21-4.35-4.35" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <h2 className="font-semibold text-2xl text-dark mb-4">
              Product Not Found
            </h2>
            <p className="text-dark-4 mb-8">
              The product you&apos;re looking for doesn&apos;t exist or may have been removed.
            </p>
            <Link
              href="/shop-with-sidebar"
              className="inline-flex font-medium text-white bg-blue py-3 px-8 rounded-md ease-out duration-200 hover:bg-blue-dark"
            >
              Continue Shopping
            </Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <Breadcrumb
        title={product.title}
        pages={["shop", "products", product.title]}
      />

      {/* Product Main Section */}
      <section className="overflow-hidden relative pb-20 pt-5 lg:pt-20 xl:pt-28">
        <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          <div className="flex flex-col lg:flex-row gap-7.5 xl:gap-17.5">
            {/* Images */}
            <div className="lg:max-w-[570px] w-full">
              <div className="lg:min-h-[512px] rounded-lg shadow-1 bg-gray-2 p-4 sm:p-7.5 relative flex items-center justify-center">
                {discount > 0 && (
                  <span className="absolute top-4 left-4 inline-flex font-medium text-custom-sm text-white bg-blue rounded py-0.5 px-2.5 z-10">
                    {discount}% OFF
                  </span>
                )}
                {product.imgs?.previews?.[previewImg] && (
                  <Image
                    src={product.imgs.previews[previewImg]}
                    alt={product.title}
                    width={400}
                    height={400}
                    className="transition-all duration-300"
                  />
                )}
              </div>

              {/* Thumbnails */}
              <div className="flex flex-wrap sm:flex-nowrap gap-4.5 mt-6">
                {product.imgs?.thumbnails.map((thumb, key) => (
                  <button
                    onClick={() => setPreviewImg(key)}
                    key={key}
                    className={`flex items-center justify-center w-15 sm:w-25 h-15 sm:h-25 overflow-hidden rounded-lg bg-gray-2 shadow-1 ease-out duration-200 border-2 hover:border-blue ${
                      key === previewImg ? "border-blue" : "border-transparent"
                    }`}
                  >
                    <Image
                      width={50}
                      height={50}
                      src={thumb}
                      alt="thumbnail"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div className="max-w-[539px] w-full">
              <div className="flex items-start justify-between mb-3 gap-3">
                <h1 className="font-semibold text-xl sm:text-2xl xl:text-custom-3 text-dark">
                  {product.title}
                </h1>
                {discount > 0 && (
                  <div className="flex-shrink-0 inline-flex font-medium text-custom-sm text-white bg-blue rounded py-0.5 px-2.5">
                    {discount}% OFF
                  </div>
                )}
              </div>

              {/* Rating & Stock */}
              <div className="flex flex-wrap items-center gap-5.5 mb-4.5">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>{starSVG}</span>
                    ))}
                  </div>
                  <span className="text-custom-sm">
                    ({product.reviews} reviews)
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <g clipPath="url(#instock)">
                      <path
                        d="M10 0.56C4.78 0.56 0.56 4.78 0.56 10C0.56 15.22 4.78 19.47 10 19.47C15.22 19.47 19.47 15.22 19.47 10C19.47 4.78 15.22 0.56 10 0.56ZM10 18.06C5.56 18.06 1.97 14.44 1.97 10C1.97 5.56 5.56 1.97 10 1.97C14.44 1.97 18.06 5.59 18.06 10.03C18.06 14.44 14.44 18.06 10 18.06Z"
                        fill="#22AD5C"
                      />
                      <path
                        d="M12.69 7.09L8.97 10.72L7.28 9.06C7 8.78 6.56 8.81 6.28 9.06C6 9.34 6.03 9.78 6.28 10.06L8.28 12C8.47 12.19 8.72 12.28 8.97 12.28C9.22 12.28 9.47 12.19 9.66 12L13.69 8.12C13.97 7.84 13.97 7.41 13.69 7.12C13.41 6.84 12.97 6.84 12.69 7.09Z"
                        fill="#22AD5C"
                      />
                    </g>
                    <defs>
                      <clipPath id="instock">
                        <rect width="20" height="20" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="text-green">In Stock</span>
                </div>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-2xl text-dark">
                    ${product.discountedPrice.toFixed(2)}
                  </span>
                  <span className="font-medium text-lg text-dark-4 line-through">
                    ${product.price.toFixed(2)}
                  </span>
                  {discount > 0 && (
                    <span className="text-green font-medium text-custom-sm">
                      Save ${(product.price - product.discountedPrice).toFixed(2)}
                    </span>
                  )}
                </div>
              </div>

              {/* Perks */}
              <ul className="flex flex-col gap-2 mb-7.5">
                <li className="flex items-center gap-2.5">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.36 8.36C13.6 8.11 13.6 7.72 13.36 7.47C13.11 7.23 12.72 7.23 12.48 7.47L8.75 11.2L7.53 9.97C7.28 9.73 6.89 9.73 6.64 9.97C6.4 10.22 6.4 10.61 6.64 10.86L8.31 12.53C8.55 12.77 8.95 12.77 9.19 12.53L13.36 8.36Z" fill="#3C50E0" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M10 1.04C5.05 1.04 1.04 5.05 1.04 10C1.04 14.95 5.05 18.96 10 18.96C14.95 18.96 18.96 14.95 18.96 10C18.96 5.05 14.95 1.04 10 1.04ZM2.29 10C2.29 5.74 5.74 2.29 10 2.29C14.26 2.29 17.71 5.74 17.71 10C17.71 14.26 14.26 17.71 10 17.71C5.74 17.71 2.29 14.26 2.29 10Z" fill="#3C50E0" />
                  </svg>
                  Free delivery available on orders over $100
                </li>
                <li className="flex items-center gap-2.5">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.36 8.36C13.6 8.11 13.6 7.72 13.36 7.47C13.11 7.23 12.72 7.23 12.48 7.47L8.75 11.2L7.53 9.97C7.28 9.73 6.89 9.73 6.64 9.97C6.4 10.22 6.4 10.61 6.64 10.86L8.31 12.53C8.55 12.77 8.95 12.77 9.19 12.53L13.36 8.36Z" fill="#3C50E0" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M10 1.04C5.05 1.04 1.04 5.05 1.04 10C1.04 14.95 5.05 18.96 10 18.96C14.95 18.96 18.96 14.95 18.96 10C18.96 5.05 14.95 1.04 10 1.04ZM2.29 10C2.29 5.74 5.74 2.29 10 2.29C14.26 2.29 17.71 5.74 17.71 10C17.71 14.26 14.26 17.71 10 17.71C5.74 17.71 2.29 14.26 2.29 10Z" fill="#3C50E0" />
                  </svg>
                  Save {discount}% — Limited Time Offer
                </li>
                <li className="flex items-center gap-2.5">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.36 8.36C13.6 8.11 13.6 7.72 13.36 7.47C13.11 7.23 12.72 7.23 12.48 7.47L8.75 11.2L7.53 9.97C7.28 9.73 6.89 9.73 6.64 9.97C6.4 10.22 6.4 10.61 6.64 10.86L8.31 12.53C8.55 12.77 8.95 12.77 9.19 12.53L13.36 8.36Z" fill="#3C50E0" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M10 1.04C5.05 1.04 1.04 5.05 1.04 10C1.04 14.95 5.05 18.96 10 18.96C14.95 18.96 18.96 14.95 18.96 10C18.96 5.05 14.95 1.04 10 1.04ZM2.29 10C2.29 5.74 5.74 2.29 10 2.29C14.26 2.29 17.71 5.74 17.71 10C17.71 14.26 14.26 17.71 10 17.71C5.74 17.71 2.29 14.26 2.29 10Z" fill="#3C50E0" />
                  </svg>
                  30-day hassle-free returns
                </li>
              </ul>

              {/* Color picker */}
              <div className="flex items-center gap-4 border-t border-gray-3 pt-7.5 pb-5">
                <div className="min-w-[65px]">
                  <h4 className="font-medium text-dark">Color:</h4>
                </div>
                <div className="flex items-center gap-2.5">
                  {colors.map((color, key) => (
                    <button
                      key={key}
                      onClick={() => setActiveColor(color)}
                      aria-label={`Select color ${color}`}
                      className={`flex items-center justify-center w-6 h-6 rounded-full ease-out duration-200 ${
                        activeColor === color ? "ring-2 ring-offset-2 ring-blue" : ""
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Quantity + Actions */}
              <div className="flex flex-wrap items-center gap-4.5 border-b border-gray-3 pb-7.5">
                <div className="flex items-center rounded-md border border-gray-3">
                  <button
                    aria-label="Decrease quantity"
                    className="flex items-center justify-center w-12 h-12 ease-out duration-200 hover:text-blue"
                    onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                  >
                    <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3.33 10C3.33 9.54 3.71 9.17 4.17 9.17H15.83C16.29 9.17 16.67 9.54 16.67 10C16.67 10.46 16.29 10.83 15.83 10.83H4.17C3.71 10.83 3.33 10.46 3.33 10Z" fill="" />
                    </svg>
                  </button>
                  <span className="flex items-center justify-center w-16 h-12 border-x border-gray-4 font-medium">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Increase quantity"
                    className="flex items-center justify-center w-12 h-12 ease-out duration-200 hover:text-blue"
                  >
                    <svg className="fill-current" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3.33 10C3.33 9.54 3.71 9.17 4.17 9.17H15.83C16.29 9.17 16.67 9.54 16.67 10C16.67 10.46 16.29 10.83 15.83 10.83H4.17C3.71 10.83 3.33 10.46 3.33 10Z" fill="" />
                      <path d="M10 16.67C9.54 16.67 9.17 16.29 9.17 15.83L9.17 4.17C9.17 3.71 9.54 3.33 10 3.33C10.46 3.33 10.83 3.71 10.83 4.17L10.83 15.83C10.83 16.29 10.46 16.67 10 16.67Z" fill="" />
                    </svg>
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className={`inline-flex font-medium text-white py-3 px-7 rounded-md ease-out duration-200 ${
                    addedToCart
                      ? "bg-green hover:bg-green-dark"
                      : "bg-blue hover:bg-blue-dark"
                  }`}
                >
                  {addedToCart ? "Added to Cart ✓" : "Add to Cart"}
                </button>

                <button
                  onClick={handleAddToWishlist}
                  aria-label="Add to wishlist"
                  className={`flex items-center justify-center w-12 h-12 rounded-md border ease-out duration-200 ${
                    addedToWishlist
                      ? "text-white bg-dark border-dark"
                      : "border-gray-3 hover:text-white hover:bg-dark hover:border-transparent"
                  }`}
                >
                  <svg className="fill-current" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M5.62 4.42C3.97 5.18 2.75 6.99 2.75 9.14C2.75 11.33 3.65 13.03 4.94 14.48C6 15.68 7.29 16.67 8.54 17.63C8.84 17.86 9.14 18.09 9.43 18.32C9.95 18.74 10.42 19.1 10.87 19.36C11.33 19.63 11.69 19.75 12 19.75C12.31 19.75 12.67 19.63 13.13 19.36C13.58 19.1 14.05 18.74 14.57 18.32C14.86 18.09 15.16 17.86 15.46 17.63C16.71 16.67 18 15.68 19.06 14.48C20.35 13.03 21.25 11.33 21.25 9.14C21.25 6.99 20.03 5.18 18.38 4.42C16.76 3.69 14.6 3.88 12.54 6.02C12.4 6.17 12.2 6.25 12 6.25C11.8 6.25 11.6 6.17 11.46 6.02C9.4 3.88 7.24 3.69 5.62 4.42ZM12 4.46C9.69 2.39 7.1 2.1 5 3.06C2.78 4.07 1.25 6.43 1.25 9.14C1.25 11.8 2.36 13.84 3.82 15.48C4.98 16.79 6.41 17.89 7.67 18.86C7.96 19.08 8.23 19.29 8.5 19.5C9.01 19.9 9.56 20.33 10.12 20.66C10.67 20.99 11.31 21.25 12 21.25C12.69 21.25 13.33 20.99 13.88 20.66C14.44 20.33 14.99 19.9 15.5 19.5C15.77 19.29 16.04 19.08 16.33 18.86C17.59 17.89 19.02 16.79 20.18 15.48C21.64 13.84 22.75 11.8 22.75 9.14C22.75 6.43 21.22 4.07 19 3.06C16.9 2.1 14.31 2.39 12 4.46Z" fill="" />
                  </svg>
                </button>
              </div>

              {/* Meta info */}
              <div className="flex flex-col gap-3 pt-6">
                <div className="flex items-center gap-3 text-custom-sm">
                  <span className="text-dark font-medium min-w-[80px]">SKU:</span>
                  <span className="text-dark-4">PRD-{String(product.id).padStart(4, "0")}</span>
                </div>
                <div className="flex items-center gap-3 text-custom-sm">
                  <span className="text-dark font-medium min-w-[80px]">Category:</span>
                  <Link href="/categories" className="text-blue hover:text-blue-dark ease-out duration-200">
                    Electronics
                  </Link>
                </div>
                <div className="flex items-center gap-3 text-custom-sm">
                  <span className="text-dark font-medium min-w-[80px]">Share:</span>
                  <div className="flex items-center gap-2">
                    {["Facebook", "Twitter", "Pinterest"].map((s) => (
                      <a
                        key={s}
                        href="#"
                        className="text-dark-4 hover:text-blue ease-out duration-200 text-custom-sm"
                      >
                        {s}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="overflow-hidden bg-gray-2 py-20">
        <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          {/* Tab headers */}
          <div className="flex flex-wrap items-center bg-white rounded-[10px] shadow-1 gap-5 xl:gap-12.5 py-4.5 px-4 sm:px-6 mb-10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`font-medium lg:text-lg ease-out duration-200 hover:text-blue relative before:h-0.5 before:bg-blue before:absolute before:left-0 before:bottom-0 before:ease-out before:duration-200 hover:before:w-full ${
                  activeTab === tab.id
                    ? "text-blue before:w-full"
                    : "text-dark before:w-0"
                }`}
              >
                {tab.title}
              </button>
            ))}
          </div>

          {/* Tab content — Description */}
          <div className={activeTab === "description" ? "block" : "hidden"}>
            <div className="flex flex-col sm:flex-row gap-7.5 xl:gap-12.5">
              <div className="max-w-[670px] w-full">
                <h2 className="font-medium text-2xl text-dark mb-7">Specifications:</h2>
                <p className="mb-6">
                  Experience premium quality with the {product.title}. Designed for
                  performance and built to last, this product delivers an unmatched
                  combination of style, functionality, and value.
                </p>
                <p className="mb-6">
                  Whether you&apos;re a professional or an enthusiast, the {product.title}
                  provides the features you need to stay productive, entertained,
                  and connected.
                </p>
                <p>
                  Backed by a comprehensive warranty and excellent customer support,
                  your purchase is protected.
                </p>
              </div>
              <div className="max-w-[447px] w-full">
                <h2 className="font-medium text-2xl text-dark mb-7">What&apos;s in the Box:</h2>
                <ul className="flex flex-col gap-3">
                  {["Product Unit", "User Manual", "Warranty Card", "Charging Cable", "Protective Case"].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-dark-3">
                      <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 1L12.39 6.26L18.18 7.11L14.09 11.1L15.12 16.87L10 14.07L4.88 16.87L5.91 11.1L1.82 7.11L7.61 6.26L10 1Z" fill="#3C50E0" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Tab content — Additional Information */}
          <div className={activeTab === "additional" ? "block" : "hidden"}>
            <div className="rounded-xl bg-white shadow-1 p-4 sm:p-6">
              {[
                ["Brand", "NextCommerce"],
                ["Model", product.title],
                ["SKU", `PRD-${String(product.id).padStart(4, "0")}`],
                ["Weight", "0.8 kg"],
                ["Dimensions", "15 × 10 × 5 cm"],
                ["Color", "Multiple Options"],
                ["Warranty", "12 Months"],
                ["Country of Origin", "United States"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-md even:bg-gray-1 flex py-4 px-4 sm:px-5">
                  <div className="max-w-[250px] min-w-[140px] w-full">
                    <p className="text-sm sm:text-base text-dark font-medium">{label}</p>
                  </div>
                  <div className="w-full">
                    <p className="text-sm sm:text-base text-dark-3">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tab content — Reviews */}
          <div className={activeTab === "reviews" ? "block" : "hidden"}>
            <div className="bg-white rounded-xl shadow-1 p-4 sm:p-8">
              {/* Summary */}
              <div className="flex flex-col sm:flex-row gap-8 mb-10">
                <div className="flex flex-col items-center justify-center bg-gray-2 rounded-xl p-6 min-w-[140px]">
                  <span className="font-bold text-heading-4 text-dark">4.8</span>
                  <div className="flex items-center gap-1 my-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>{starSVG}</span>
                    ))}
                  </div>
                  <span className="text-dark-4 text-custom-sm">
                    {product.reviews} Reviews
                  </span>
                </div>

                <div className="flex-1 flex flex-col gap-2.5">
                  {[5, 4, 3, 2, 1].map((star) => (
                    <div key={star} className="flex items-center gap-3">
                      <span className="text-custom-sm text-dark-4 min-w-[10px]">{star}</span>
                      <svg className="fill-[#FFA645] flex-shrink-0" width="14" height="14" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.79 6.72L11.7 5.93L9.39 1.1C9.23 0.76 8.78 0.76 8.61 1.1L6.3 5.96L1.24 6.72C0.87 6.78 0.73 7.26 1.01 7.51L4.7 11.31L3.83 16.62C3.77 16.99 4.13 17.3 4.47 17.07L9.06 14.57L13.61 17.07C13.92 17.24 14.32 16.96 14.23 16.62L13.36 11.31L17.04 7.51C17.27 7.26 17.16 6.78 16.79 6.72Z" fill="" />
                      </svg>
                      <div className="flex-1 h-2 bg-gray-3 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#FFA645] rounded-full"
                          style={{
                            width: `${star === 5 ? 70 : star === 4 ? 20 : star === 3 ? 6 : star === 2 ? 3 : 1}%`,
                          }}
                        />
                      </div>
                      <span className="text-custom-sm text-dark-4 min-w-[30px] text-right">
                        {star === 5 ? "70%" : star === 4 ? "20%" : star === 3 ? "6%" : star === 2 ? "3%" : "1%"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sample Reviews */}
              <div className="flex flex-col gap-7.5">
                {[
                  {
                    name: "Alex Johnson",
                    date: "March 15, 2025",
                    rating: 5,
                    text: "Absolutely love this product! The build quality is outstanding and it performs exactly as advertised. Highly recommend to anyone looking for a reliable option.",
                  },
                  {
                    name: "Sarah Mitchell",
                    date: "February 28, 2025",
                    rating: 4,
                    text: "Great value for the price. The setup was simple and it works flawlessly. Only minor gripe is the packaging could be more eco-friendly.",
                  },
                  {
                    name: "David Chen",
                    date: "January 10, 2025",
                    rating: 5,
                    text: "Exceeded my expectations. Fast delivery, well-packaged, and the product is top-notch. Will definitely purchase again.",
                  },
                ].map((review, i) => (
                  <div key={i} className="flex flex-col sm:flex-row gap-5 pb-7.5 border-b border-gray-3 last:border-b-0 last:pb-0">
                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-blue-light-5 text-blue font-semibold text-lg">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h4 className="font-medium text-dark">{review.name}</h4>
                        <span className="text-dark-5 text-custom-sm">{review.date}</span>
                        <div className="flex items-center gap-0.5">
                          {[...Array(review.rating)].map((_, si) => (
                            <span key={si}>{starSVG}</span>
                          ))}
                        </div>
                      </div>
                      <p className="text-dark-3">{review.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Write Review CTA */}
              <div className="mt-8 pt-8 border-t border-gray-3">
                <h4 className="font-medium text-xl text-dark mb-5">Write a Review</h4>
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-dark-4 text-custom-sm min-w-[60px]">Your Rating</span>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <button key={i} aria-label={`Rate ${i + 1} star`} className="text-[#FFA645] hover:scale-110 ease-out duration-200">
                          <svg width="20" height="20" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M16.79 6.72L11.7 5.93L9.39 1.1C9.23 0.76 8.78 0.76 8.61 1.1L6.3 5.96L1.24 6.72C0.87 6.78 0.73 7.26 1.01 7.51L4.7 11.31L3.83 16.62C3.77 16.99 4.13 17.3 4.47 17.07L9.06 14.57L13.61 17.07C13.92 17.24 14.32 16.96 14.23 16.62L13.36 11.31L17.04 7.51C17.27 7.26 17.16 6.78 16.79 6.72Z" fill="currentColor" />
                          </svg>
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    rows={4}
                    placeholder="Share your experience with this product..."
                    className="rounded-md border border-gray-3 bg-gray-1 placeholder:text-dark-5 w-full p-4 outline-none duration-200 focus:border-transparent focus:shadow-input focus:ring-2 focus:ring-blue/20"
                  />
                  <button className="self-start inline-flex font-medium text-white bg-blue py-2.5 px-7 rounded-md ease-out duration-200 hover:bg-blue-dark">
                    Submit Review
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="overflow-hidden py-20 bg-white">
        <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-semibold text-xl xl:text-heading-5 text-dark">
              Related Products
            </h2>
            <Link
              href="/shop-with-sidebar"
              className="font-medium text-blue hover:text-blue-dark ease-out duration-200 text-custom-sm inline-flex items-center gap-1.5"
            >
              View All
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-7.5 gap-y-9">
            {relatedProducts.map((related) => (
              <Link
                href={`/products/${related.id}`}
                key={related.id}
                className="group block"
              >
                <div className="relative overflow-hidden flex items-center justify-center rounded-lg bg-white shadow-1 min-h-[200px] mb-4 border border-gray-3 ease-out duration-200 group-hover:shadow-3">
                  <Image
                    src={related.imgs?.previews[0] || ""}
                    alt={related.title}
                    width={180}
                    height={180}
                    className="transition-transform ease-out duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center gap-1 mb-1.5">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>{starSVG}</span>
                  ))}
                  <span className="text-custom-sm text-dark-4 ml-1">({related.reviews})</span>
                </div>
                <h3 className="font-medium text-dark group-hover:text-blue ease-out duration-200 mb-1.5 text-custom-sm line-clamp-2">
                  {related.title}
                </h3>
                <span className="flex items-center gap-2 font-medium">
                  <span className="text-dark">${related.discountedPrice}</span>
                  <span className="text-dark-4 line-through text-custom-sm">${related.price}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProductDetails;

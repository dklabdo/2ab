"use client";
import React, { useState } from "react";
import Breadcrumb from "../Common/Breadcrumb";
import Image from "next/image";
import Link from "next/link";
import shopData from "../Shop/shopData";

const categoryData = [
  {
    title: "Televisions",
    id: 1,
    img: "/images/categories/categories-01.png",
    productCount: 24,
    description: "Smart TVs, OLED, QLED, and more",
    bg: "from-blue-light-5 to-white",
    iconColor: "text-blue",
  },
  {
    title: "Laptop & PC",
    id: 2,
    img: "/images/categories/categories-02.png",
    productCount: 38,
    description: "Ultrabooks, gaming laptops, desktops",
    bg: "from-green-light-6 to-white",
    iconColor: "text-green",
  },
  {
    title: "Mobile & Tablets",
    id: 3,
    img: "/images/categories/categories-03.png",
    productCount: 52,
    description: "Smartphones, tablets, accessories",
    bg: "from-blue-light-5 to-white",
    iconColor: "text-blue",
  },
  {
    title: "Games & Videos",
    id: 4,
    img: "/images/categories/categories-04.png",
    productCount: 17,
    description: "Consoles, controllers, game titles",
    bg: "from-red-light-6 to-white",
    iconColor: "text-red",
  },
  {
    title: "Home Appliances",
    id: 5,
    img: "/images/categories/categories-05.png",
    productCount: 45,
    description: "Kitchen, cleaning, and home devices",
    bg: "from-yellow-light-4 to-white",
    iconColor: "text-yellow-dark",
  },
  {
    title: "Health & Sports",
    id: 6,
    img: "/images/categories/categories-06.png",
    productCount: 30,
    description: "Fitness trackers, sports equipment",
    bg: "from-green-light-6 to-white",
    iconColor: "text-green",
  },
  {
    title: "Watches",
    id: 7,
    img: "/images/categories/categories-07.png",
    productCount: 21,
    description: "Smart watches, luxury, and sport",
    bg: "from-blue-light-5 to-white",
    iconColor: "text-blue",
  },
  {
    title: "Audio & Sound",
    id: 8,
    img: "/images/categories/categories-04.png",
    productCount: 33,
    description: "Headphones, speakers, soundbars",
    bg: "from-red-light-6 to-white",
    iconColor: "text-red",
  },
];

const ShopCategories = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const filteredCategories = categoryData.filter((cat) =>
    cat.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const featuredProducts = selectedCategory
    ? shopData.slice(0, 4)
    : shopData.slice(0, 4);

  return (
    <>
      <Breadcrumb title={"Browse Categories"} pages={["categories"]} />

      {/* Hero Banner */}
      <section className="overflow-hidden py-10 bg-gray-2 border-b border-gray-3">
        <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <span className="inline-flex items-center gap-2 text-blue font-medium text-custom-sm mb-3">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_cat)">
                    <path
                      d="M3.94 13.45C2.65 12.16 2.01 11.52 1.77 10.68C1.53 9.84 1.73 8.96 2.14 7.18L2.38 6.16C2.72 4.67 2.9 3.92 3.41 3.41C3.92 2.9 4.67 2.72 6.16 2.38L7.18 2.14C8.96 1.73 9.84 1.53 10.68 1.77C11.52 2.01 12.16 2.65 13.45 3.94L14.97 5.47C17.21 7.71 18.33 8.83 18.33 10.22C18.33 11.61 17.21 12.73 14.97 14.97C12.73 17.21 11.61 18.33 10.22 18.33C8.83 18.33 7.71 17.21 5.46 14.97L3.94 13.45Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="7.17"
                      cy="7.4"
                      r="1.67"
                      transform="rotate(-45 7.17 7.4)"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M9.62 15.42L15.43 9.6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_cat">
                      <rect width="20" height="20" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
                All Product Categories
              </span>
              <h1 className="font-semibold text-xl sm:text-2xl xl:text-heading-5 text-dark mb-4">
                Discover What You&apos;re Looking For
              </h1>
              <p className="text-dark-4 max-w-md">
                Explore our wide range of product categories. From the latest
                gadgets to home essentials — find exactly what you need.
              </p>
            </div>

            {/* Search bar */}
            <div className="w-full md:max-w-[380px]">
              <div className="relative">
                <input
                  type="search"
                  id="category-search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search categories..."
                  className="w-full bg-white rounded-md border border-gray-3 py-3.5 pl-5 pr-12 text-dark outline-none duration-200 focus:border-transparent focus:shadow-input focus:ring-2 focus:ring-blue/20 placeholder:text-dark-5"
                />
                <button
                  aria-label="Search categories"
                  className="absolute right-0 top-0 h-full w-12 flex items-center justify-center rounded-r-md bg-blue text-white hover:bg-blue-dark ease-out duration-200"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M8.75 2.5a6.25 6.25 0 100 12.5 6.25 6.25 0 000-12.5zM1.25 8.75a7.5 7.5 0 1113.48 4.527l3.622 3.623a.625.625 0 01-.884.884l-3.623-3.622A7.5 7.5 0 011.25 8.75z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="overflow-hidden py-15 bg-gray-2">
        <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          {filteredCategories.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <svg
                className="text-gray-4 mb-4"
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="11" cy="11" r="8" strokeWidth="1.5" />
                <path d="m21 21-4.35-4.35" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <h3 className="font-medium text-xl text-dark mb-2">
                No categories found
              </h3>
              <p className="text-dark-4">
                Try a different search term.
              </p>
              <button
                onClick={() => setSearchTerm("")}
                className="mt-5 inline-flex font-medium text-white bg-blue py-2.5 px-6 rounded-md ease-out duration-200 hover:bg-blue-dark"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 xl:gap-7.5">
              {filteredCategories.map((category) => (
                <Link
                  href="/shop-with-sidebar"
                  key={category.id}
                  id={`category-${category.id}`}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`group block bg-white rounded-xl shadow-1 overflow-hidden ease-out duration-200 hover:shadow-3 border-2 ${
                    selectedCategory === category.id
                      ? "border-blue"
                      : "border-transparent"
                  }`}
                >
                  {/* image */}
                  <div className={`bg-gradient-to-b ${category.bg} p-6 flex items-center justify-center min-h-[140px] xl:min-h-[180px]`}>
                    <Image
                      src={category.img}
                      alt={category.title}
                      width={120}
                      height={120}
                      className="object-contain transition-transform ease-out duration-300 group-hover:scale-110"
                    />
                  </div>

                  {/* info */}
                  <div className="p-4 xl:p-5 border-t border-gray-3">
                    <h3 className="font-semibold text-dark text-base group-hover:text-blue ease-out duration-200 mb-1">
                      {category.title}
                    </h3>
                    <p className="text-dark-4 text-custom-sm mb-3 line-clamp-1">
                      {category.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-custom-sm text-dark-4">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M10 3a7 7 0 100 14A7 7 0 0010 3zM1.667 10a8.333 8.333 0 1116.667 0 8.333 8.333 0 01-16.667 0z"
                          />
                          <path d="M10 6.667a.833.833 0 01.833.833v2.5h2.5a.833.833 0 010 1.667h-3.333a.833.833 0 01-.833-.833V7.5A.833.833 0 0110 6.667z" />
                        </svg>
                        {category.productCount} Products
                      </span>
                      <span className="inline-flex items-center gap-1 text-custom-sm text-blue font-medium group-hover:gap-2 ease-out duration-200">
                        Browse
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products Strip */}
      <section className="overflow-hidden py-15 bg-white">
        <div className="max-w-[1170px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          <div className="flex items-center gap-2.5 mb-2">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 1L12.39 6.26L18.18 7.11L14.09 11.1L15.12 16.87L10 14.07L4.88 16.87L5.91 11.1L1.82 7.11L7.61 6.26L10 1Z"
                fill="#FFA645"
                stroke="#FFA645"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-medium text-dark">Featured Items</span>
          </div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-semibold text-xl xl:text-heading-5 text-dark">
              Popular Picks Across Categories
            </h2>
            <Link
              href="/shop-with-sidebar"
              className="font-medium text-blue hover:text-blue-dark ease-out duration-200 text-custom-sm inline-flex items-center gap-1.5"
            >
              View All
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7.5 gap-y-9">
            {featuredProducts.map((item, key) => (
              <Link
                href="/shop-details"
                key={key}
                className="group block"
              >
                <div className="relative overflow-hidden flex items-center justify-center rounded-lg bg-white shadow-1 min-h-[220px] mb-4 border border-gray-3 ease-out duration-200 group-hover:shadow-3">
                  <Image
                    src={item.imgs.previews[0]}
                    alt={item.title}
                    width={200}
                    height={200}
                    className="transition-transform ease-out duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center font-medium text-custom-sm text-white bg-blue rounded px-2 py-0.5">
                      -{Math.round(((item.price - item.discountedPrice) / item.price) * 100)}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-1.5">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="fill-[#FFA645]"
                      width="14"
                      height="14"
                      viewBox="0 0 18 18"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M16.79 6.72L11.7 5.93L9.39 1.1C9.23 0.76 8.78 0.76 8.61 1.1L6.3 5.96L1.24 6.72C0.87 6.78 0.73 7.26 1.01 7.51L4.7 11.31L3.83 16.62C3.77 16.99 4.13 17.3 4.47 17.07L9.06 14.57L13.61 17.07C13.92 17.24 14.32 16.96 14.23 16.62L13.36 11.31L17.04 7.51C17.27 7.26 17.16 6.78 16.79 6.72Z" fill="" />
                    </svg>
                  ))}
                  <span className="text-custom-sm text-dark-4 ml-1">({item.reviews})</span>
                </div>

                <h3 className="font-medium text-dark group-hover:text-blue ease-out duration-200 mb-1.5 text-custom-sm">
                  {item.title}
                </h3>
                <span className="flex items-center gap-2 font-medium">
                  <span className="text-dark">${item.discountedPrice}</span>
                  <span className="text-dark-4 line-through text-custom-sm">${item.price}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopCategories;

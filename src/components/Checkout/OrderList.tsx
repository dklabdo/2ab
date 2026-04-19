"use client";
import React from "react";
import { useAppSelector } from "@/redux/store";
import Image from "next/image";

const OrderList = () => {
  const cartItems = useAppSelector((state) => state.cartReducer.items);

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.discountedPrice * item.quantity,
    0
  );
  const shipping = 15.0;
  const total = subtotal + shipping;

  return (
    <div className="bg-white shadow-1 rounded-[10px]">
      <div className="border-b border-gray-3 py-5 px-4 sm:px-8.5">
        <h3 className="font-medium text-xl text-dark">Your Order</h3>
      </div>

      <div className="pt-2.5 pb-8.5 px-4 sm:px-8.5">
        {/* title */}
        <div className="flex items-center justify-between py-5 border-b border-gray-3">
          <div>
            <h4 className="font-medium text-dark">Product</h4>
          </div>
          <div>
            <h4 className="font-medium text-dark text-right">Subtotal</h4>
          </div>
        </div>

        {/* items */}
        {cartItems.length > 0 ? (
          cartItems.map((item, key) => (
            <div
              key={key}
              className="flex items-center justify-between py-4 border-b border-gray-3 gap-3"
            >
              <div className="flex items-center gap-3">
                {item.imgs?.previews?.[0] && (
                  <div className="flex-shrink-0 w-12 h-12 overflow-hidden rounded-md bg-gray-2 border border-gray-3">
                    <Image
                      src={item.imgs.previews[0]}
                      alt={item.title}
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}
                <div>
                  <p className="text-dark text-custom-sm">{item.title}</p>
                  <p className="text-dark-4 text-custom-sm">
                    Qty: {item.quantity}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-dark text-right font-medium">
                  ${(item.discountedPrice * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))
        ) : (
          <>
            <div className="flex items-center justify-between py-5 border-b border-gray-3">
              <p className="text-dark">iPhone 14 Plus , 6/128GB</p>
              <p className="text-dark text-right">$899.00</p>
            </div>
            <div className="flex items-center justify-between py-5 border-b border-gray-3">
              <p className="text-dark">Asus RT Dual Band Router</p>
              <p className="text-dark text-right">$129.00</p>
            </div>
            <div className="flex items-center justify-between py-5 border-b border-gray-3">
              <p className="text-dark">Havit HV-G69 USB Gamepad</p>
              <p className="text-dark text-right">$29.00</p>
            </div>
          </>
        )}

        {/* Subtotal */}
        <div className="flex items-center justify-between py-4 border-b border-gray-3">
          <p className="text-dark">Subtotal</p>
          <p className="text-dark text-right">
            {cartItems.length > 0 ? `$${subtotal.toFixed(2)}` : "$1,057.00"}
          </p>
        </div>

        {/* Shipping */}
        <div className="flex items-center justify-between py-4 border-b border-gray-3">
          <p className="text-dark">Shipping Fee</p>
          <p className="text-dark text-right">
            {cartItems.length > 0
              ? `$${shipping.toFixed(2)}`
              : "$15.00"}
          </p>
        </div>

        {/* total */}
        <div className="flex items-center justify-between pt-5">
          <p className="font-medium text-lg text-dark">Total</p>
          <p className="font-medium text-lg text-dark text-right">
            {cartItems.length > 0 ? `$${total.toFixed(2)}` : "$1,072.00"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderList;

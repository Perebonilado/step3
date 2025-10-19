"use client";

import React from "react";
import CheckoutModal from "@/components/CheckoutModal";
import Container from "@/components/Container";
import Header from "@/components/Header";
import Product from "@/components/Product";
import { CartItem } from "@/models/Cart";
import { ProductModel } from "@/models/Product";
import { NextPage } from "next";
import { useState } from "react";

const Home: NextPage = () => {
  const [products, setProducts] = useState<ProductModel[]>([
    {
      id: "124",
      image: "/soap.jpg",
      title: "Dove soap",
      description:
        "Gently cleanses and nourishes your skin with natural oils for a soft, fresh glow.",
      price: 39.99,
    },
    {
      id: "125",
      image: "/deodorant.jpg",
      title: "Axe Deo",
      description:
        "Gently cleanses and nourishes your skin with natural oils for a soft, fresh glow.",
      price: 99.99,
    },
  ]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [cart, SetCart] = useState<CartItem[]>([]);

  return (
    <>
      <CheckoutModal
        cartItems={cart}
        isOpen={isCheckoutOpen}
        onCheckout={() => {}}
        onClose={() => {
          setIsCheckoutOpen(false);
        }}
        onRemoveItem={(productId) => {
          SetCart((cart) => {
            return cart.filter((item) => item.productId !== productId);
          });
        }}
        onUpdateQuantity={(productId, newQuantity) => {
          SetCart((cart) => {
            return cart.map((item) => {
              if (item.productId === productId) {
                return {
                  ...item,
                  quantity: newQuantity,
                };
              }

              return item;
            });
          });
        }}
      />
      <div className="pb-10">
        <Header
          handleOpenCheckout={() => {
            setIsCheckoutOpen(true);
          }}
          totalItems={cart.reduce((acc, curVal) => {
            return acc + curVal.quantity;
          }, 0)}
        />
        <Container>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {products.map((product) => {
              return (
                <Product
                  {...product}
                  key={product.id}
                  onAddToCart={(id, quantity) => {
                    const existingCartItem = cart.find(
                      (item) => item.productId === id
                    );
                    if (existingCartItem) {
                      const newQuantity = existingCartItem.quantity + quantity;
                      const mutatedItem = {
                        ...existingCartItem,
                        quantity: newQuantity,
                      };
                      SetCart((value) => {
                        const filteredOutExisting = value.filter(
                          (item) => item.productId !== mutatedItem.productId
                        );
                        const withUpdatedItem = [
                          mutatedItem,
                          ...filteredOutExisting,
                        ];
                        return withUpdatedItem;
                      });
                    } else {
                      const productToAdd = products.find(
                        (product) => product.id === id
                      );
                      if (!productToAdd) {
                        return;
                      }

                      const newCartItem: CartItem = {
                        image: productToAdd.image,
                        price: productToAdd.price,
                        productId: productToAdd.id,
                        quantity,
                        title: productToAdd.title,
                      };

                      SetCart([newCartItem, ...cart]);
                    }
                  }}
                />
              );
            })}
          </div>
        </Container>
      </div>
    </>
  );
};

export default Home;

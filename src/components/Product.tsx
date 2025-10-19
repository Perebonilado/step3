import React, { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Plus, Minus } from "lucide-react";
import { ProductModel } from "@/models/Product";

interface Props extends ProductModel {
  onAddToCart: (qid: string, uantity: number) => void;
}

const Product: React.FC<Props> = ({
  image,
  title,
  description,
  price,
  id,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = async () => {
    onAddToCart(id, quantity);
    setQuantity(1);
  };

  const incrementQuantity = () => {
    setQuantity((prev) => Math.min(prev + 1, 99));
  };

  const decrementQuantity = () => {
    setQuantity((prev) => Math.max(prev - 1, 1));
  };

  return (
    <div className="group w-full max-w-sm mx-auto">
      <Card className="overflow-hidden relative rounded-3xl border-[0] shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-white to-gray-50/30 backdrop-blur-sm">
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

          <img
            src={image}
            alt={title}
            className="w-full h-56 rounded-t-3xl object-cover"
          />

          <div className="absolute bottom-4 left-4 z-20 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-white bg-black/50 backdrop-blur-md rounded-full">
              Quick View
            </span>
          </div>
        </div>

        <CardContent className="p-6 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-xl font-bold text-gray-900 leading-tight line-clamp-1 flex-1">
              {title}
            </h3>
            <div className="flex flex-col items-end">
              <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                ₦{price.toLocaleString()}
              </span>
            </div>
          </div>

          <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed min-h-[2.5rem]">
            {description}
          </p>

          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`h-4 w-4 ${
                    i < 4
                      ? "text-amber-400 fill-amber-400"
                      : "text-gray-300 fill-gray-300"
                  }`}
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
              <span className="text-xs text-gray-500 ml-1">(128)</span>
            </div>

            <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
              <button
                onClick={decrementQuantity}
                disabled={quantity <= 1}
                className="p-1.5 rounded-lg hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-sm active:scale-95"
              >
                <Minus className="h-4 w-4 text-gray-700" />
              </button>
              <span className="text-sm font-semibold text-gray-900 min-w-[1.5rem] text-center">
                {quantity}
              </span>
              <button
                onClick={incrementQuantity}
                disabled={quantity >= 99}
                className="p-1.5 rounded-lg hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-sm active:scale-95"
                data-testid="increment-button"
              >
                <Plus className="h-4 w-4 text-gray-700" />
              </button>
            </div>
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0 flex gap-3">
          <Button
            onClick={handleAddToCart}
            className="flex-1 h-12 rounded-2xl font-semibold bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
            data-testid="add-to-cart-button"
          >
            <ShoppingCart className={`h-5 w-5 mr-2`} />
            <span>Add</span>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default Product;

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";

interface CartItemProps {
  image: string;
  title: string;
  price: number;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

const CartItem: React.FC<CartItemProps> = ({
  image,
  title,
  price,
  quantity,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  return (
    <Card className="w-full max-w-xl mx-auto rounded-2xl shadow-sm border border-gray-100">
      <CardContent className="flex items-center justify-between p-4 sm:p-6">
        {/* Product Image */}
        <div className="flex items-center gap-4">
          <img
            src={image}
            alt={title}
            className="w-20 h-20 object-cover rounded-xl border border-gray-100"
          />
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-800">
              {title}
            </h3>
            <p className="text-sm text-gray-500">₦{price.toLocaleString()}</p>
          </div>
        </div>

        {/* Quantity Controls */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={onDecrease}
              className="rounded-full h-8 w-8"
            >
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-6 text-center text-sm font-medium text-gray-700">
              {quantity}
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={onIncrease}
              className="rounded-full h-8 w-8"
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {/* Remove Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onRemove}
            className="text-red-500 hover:bg-red-50 rounded-full"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CartItem;

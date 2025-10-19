import { ShoppingBag, ShoppingCart } from "lucide-react";
import React, { FC } from "react";

interface Props {
  handleOpenCheckout: () => void;
  totalItems: number;
}

const Header: FC<Props> = ({ handleOpenCheckout, totalItems }) => {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl">
              <ShoppingBag className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-lg font-bold text-gray-900">Premium Store</h1>
          </div>
          <button
            onClick={handleOpenCheckout}
            className="relative p-3 hover:bg-gray-100 rounded-xl transition-colors duration-200"
            data-testid="open-checkout-button"
          >
            <ShoppingCart className="h-6 w-6 text-gray-900" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-600 to-red-500 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-lg animate-pulse">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

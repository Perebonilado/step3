"use client"

import {
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "./ui/button";
import { CartItem } from "@/models/Cart";
import { roundUpToTwo } from "@/lib/utils";
import { useMemo } from "react";
import { SALES_TAX_PERCENTAGE } from "@/lib/constants";

const CheckoutModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, newQuantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) => {
  if (!isOpen) return null;

  const subTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalTax = useMemo(() => {
    const totalVal = (SALES_TAX_PERCENTAGE / 100) * subTotal;
    return totalVal;
  }, [subTotal]);

  const total = totalTax + subTotal;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl transform transition-all duration-300 max-h-[90vh] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-gray-900 to-gray-800 text-white p-6 rounded-t-3xl z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/10 rounded-xl backdrop-blur-sm">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Shopping Cart</h2>
                    <p className="text-sm text-gray-300 mt-0.5">
                      {cartItems.length}{" "}
                      {cartItems.length === 1 ? "item" : "items"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white/10 rounded-xl transition-colors duration-200"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <div className="inline-flex p-4 bg-gray-100 rounded-full mb-4">
                    <ShoppingCart className="h-12 w-12 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2" data-testid="empty-cart-text">
                    Your cart is empty
                  </h3>
                  <p className="text-gray-600">
                    Add some products to get started!
                  </p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.productId}
                    className="flex gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors duration-200"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-24 h-24 object-cover rounded-xl"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-gray-900 truncate">
                        {item.title}
                      </h4>
                      <p className="text-lg font-bold text-gray-800 mt-1">
                        ₦{item.price.toLocaleString()}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center gap-2 bg-white rounded-lg p-1 border border-gray-200">
                          <button
                            onClick={() =>
                              onUpdateQuantity(
                                item.productId,
                                Math.max(1, item.quantity - 1)
                              )
                            }
                            className="p-1 rounded hover:bg-gray-100 transition-colors"
                          >
                            <Minus className="h-4 w-4 text-gray-700" />
                          </button>
                          <span className="text-sm font-semibold text-gray-900 min-w-[1.5rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              onUpdateQuantity(
                                item.productId,
                                Math.min(99, item.quantity + 1)
                              )
                            }
                            className="p-1 rounded hover:bg-gray-100 transition-colors"
                          >
                            <Plus className="h-4 w-4 text-gray-700" />
                          </button>
                        </div>
                        <span className="text-sm text-gray-600">
                          = ₦{(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.productId)}
                      className="p-2 h-fit hover:bg-red-50 text-red-600 rounded-lg transition-colors duration-200"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer with Summary */}
            {cartItems.length > 0 && (
              <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 rounded-b-3xl">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-xl font-bold text-gray-900">
                    <span>Sub-total</span>
                    <span>₦{roundUpToTwo(subTotal).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-gray-900">
                    <span>Sales Tax</span>
                    <span>{SALES_TAX_PERCENTAGE}%</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-gray-900">
                    <span>Total</span>
                    <span>
                      ₦
                      <span data-testid="total-value">
                        {roundUpToTwo(total).toLocaleString()}
                      </span>
                    </span>
                  </div>
                </div>
                <Button
                  onClick={onCheckout}
                  className="w-full h-14 rounded-2xl font-semibold bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <CreditCard className="h-5 w-5 mr-2" />
                  Proceed to Checkout
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CheckoutModal;

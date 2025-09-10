import React from 'react'
import { Button } from '../ui'
import { Loader2, ShoppingCart } from "lucide-react";

interface AddToCartButtonProps{
    productQuantity: number;
    addToCardLoading: boolean
    handlAddToCart: () => void;
}
export default function AddedToCartButton({productQuantity, addToCardLoading, handlAddToCart}: AddToCartButtonProps) {
  return (
     <Button
              size="lg"
              className="flex-1 w-full"
              disabled={productQuantity === 0 || addToCardLoading}
              onClick={handlAddToCart}

            >
                {
                  addToCardLoading &&  <Loader2 className="animate-spin"/>
                }
              <ShoppingCart className="h-5 w-5 mr-2" />
              Add to Cart
            </Button>
  );
}

import { createContext, PropsWithChildren, useContext, useState } from "react";
import { CartItem, Product } from "../types";
import { randomUUID } from "expo-crypto";
type CartType = {
  items: CartItem[];
  addItems: (product: Product, size: CartItem["size"]) => void;
  updateQuantity: (itemId: string, amount: -1 | 1) => void;
  total: number;
};

export const CartContext = createContext<CartType>({
  items: [],
  addItems: () => {},
  updateQuantity: () => {},
  total: 0,
});
// context create kya
const CardProvider = ({ children }: PropsWithChildren) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const addItems = (product: Product, size: CartItem["size"]) => {
    // if already in cart , increment qunatity
    const exItems = items.find(
      (item) => item.product === product && item.size === size
    );
    if (exItems) {
      updateQuantity(exItems.id, 1);
      return;
    }

    const newCartitem: CartItem = {
      id: randomUUID(), // genrate
      product: product,
      size: size,
      product_id: product.id,
      quantity: 1,
    };
    setItems([newCartitem, ...items]);
  };
  // update function
  const updateQuantity = (itemId: string, amount: -1 | 1) => {
    setItems(
      items
        .map((item) =>
          item.id !== itemId
            ? item
            : { ...item, quantity: item.quantity + amount }
        )
        .filter((item) => item.quantity > 0)
    );
  };
  const total = items.reduce(
    (sum, item) => (sum += item.product.price * item.quantity),
    0
  );
  // console.log(items);
  return (
    <CartContext.Provider value={{ total, items, addItems, updateQuantity }}>
      {children}
    </CartContext.Provider>
  );
};
export default CardProvider;
// custom hook is good
export const useCart = () => useContext(CartContext);

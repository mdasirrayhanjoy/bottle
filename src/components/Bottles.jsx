import React, { use, useState } from "react";
import Bottle from "../Bottle";
import "../bottle.css";
import { addToStoredCart, removeFromStoredCart } from "../utilities/localStorage";
import Cart from "../../public/cart/Cart";

const Bottles = ({ bottlesPromise }) => {
  const [cart, setCart] = useState([]);
  const bottles = use(bottlesPromise);

  const handleAddToCart = (bottle) => {
    const newCart = [...cart, bottle];
    setCart(newCart);
    addToStoredCart(bottle.id);

    
  };
const handleRemoveFromCart = id => {
      console.log('Remove bottle with id:', id);
      const remainingCart = cart.filter(bottle => bottle.id !== id);
      setCart(remainingCart);
      removeFromStoredCart(id);

    }
  return (
    <div>
      <h2>Bottles : {bottles.length}</h2>
      <p>Add to cart : {cart.length}</p>
      <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
      <div className="bottle-container">
        {bottles.map((bottle) => (
          <Bottle
            key={bottle.id}
            handleAddToCart={handleAddToCart}
            bottle={bottle}
          ></Bottle>
        ))}
      </div>
    </div>
  );
};

export default Bottles;

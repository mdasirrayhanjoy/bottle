import React, { use, useState } from "react";
import Bottle from "../../src/Bottle";
import "../../src/bottle.css";
import { addItemLS } from "../uliiites/lockal-stores";

const Bottles = ({ bottlesPromise }) => {
    const [cart, setCart] = useState([]);
  const bottles = use(bottlesPromise);
  // console.log(bottles);
  const hendleAddToCart = (bottle) => {
    // console.log("Added to cart",bottle);
    const newCart = [...cart, bottle];
    setCart(newCart);
    console.log(newCart);
    addItemLS(bottle.id);
  }
  
  return (
    <div>
      <h2>Bottles : {bottles.length}</h2>
      <p>Add to cart : {cart.length}</p>
      <div className="bottle-container">
      {bottles.map((bottle) => (
        <Bottle key={bottle.id} hendleAddToCart={hendleAddToCart} bottle={bottle}></Bottle>
      ))}
      </div>
    </div>
  );
};

export default Bottles;

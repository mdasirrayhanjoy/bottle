import React from 'react';

const Bottle = ({bottle, handleAddToCart}) => {
    return (
        <div className='Cards'>
             <img src={bottle.image} alt={bottle.name} width="200" />
            <h3>{bottle.name}</h3>
            <p>Price: ${bottle.price}</p>
            <p>Color: {bottle.color}</p>
            <p>Stock: {bottle.stock}</p>
            <button onClick={() => handleAddToCart(bottle)}>Buy Now</button>
        </div>
    );
};

export default Bottle;
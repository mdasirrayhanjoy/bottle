const getStoredCart = () => {
    const storedCartString = localStorage.getItem("cart");
    if (storedCartString) {
        return JSON.parse(storedCartString);
    }
    return [];
};

const saveCartToStorage = (cart) => {
    const cartString = JSON.stringify(cart);
    localStorage.setItem("cart", cartString);
};

const addToStoredCart = (id) => {
    const cart = getStoredCart();
    cart.push(id);
    saveCartToStorage(cart);
};
const removeFromStoredCart = (id) => {
    const storageCart = getStoredCart();
    const remainingCart = storageCart.filter(bottleId => bottleId !== id);
    saveCartToStorage(remainingCart);
};

export { getStoredCart, addToStoredCart, removeFromStoredCart };

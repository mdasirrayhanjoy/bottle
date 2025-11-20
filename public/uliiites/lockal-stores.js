const getToLockalStores = () => {
    const storeCartString = localStorage.getItem('cart');
    if(storeCartString){
        const storeCart = JSON.parse(storeCartString);
        return storeCart;

    }
    else{
        return [];
    }
}

const saveCartToLocalStore  = cart =>{
    const cartString = JSON.stringify(cart);
    localStorage.setItem('cart',cartString);
}

const addItemTocardLocalStore = id =>{
const cart = getToLockalStores();
cart.push(id);
const newCart = [...cart,id];
saveCartToLocalStore (newCart);
}
export 
{
getToLockalStores as getLS,
addItemTocardLocalStore as addItemLS
    
};
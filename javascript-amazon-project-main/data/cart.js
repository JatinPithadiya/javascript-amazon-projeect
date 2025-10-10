export let cart = JSON.parse(localStorage.getItem('cart')); 

if(!cart){
    cart = [{
    id: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
    quantity: 2
},  {
    id: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
    quantity: 1
}];
}


function saveToLoacalStorage(){
    localStorage.setItem('cart', JSON.stringify(cart));
}

export function addToCart(productId) {
  let foundInCart ;
        cart.forEach(item => {
            if(item.id === productId){
                foundInCart = item;
            }
        });

        if(foundInCart){
            foundInCart.quantity += 1;
        } else{
            cart.push({id :productId, quantity: 1});
        }

        saveToLoacalStorage();

}

export function removeFromCart(productId) {
    const cartArr = [];
    cart.forEach(item => {
        if(item.id !== productId){
            cartArr.push(item);
        }
    });
    cart = cartArr;

    saveToLoacalStorage();
}


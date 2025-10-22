export let cart = JSON.parse(localStorage.getItem('cart')); 

if(!cart){
    cart = [{
    id: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
    quantity: 2,
    deliveryOptionId: '1'
},  {
    id: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
    quantity: 1,
    deliveryOptionId: '2'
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
            cart.push({
                id :productId, 
                quantity: 1,
                deliveryOptionId: '1'
            });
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

export function calculateCartQuantatity(){
      let cartQuantity = 0;
        cart.forEach(item => {
            cartQuantity += item.quantity;
        });
        return cartQuantity;
}

export function updateQuantity(productId, newQuantity){
     if(newQuantity <= 0) {
        return;
    } 
    
    cart.forEach(item => {
        if(item.id === productId) {
            item.quantity = parseInt(newQuantity);
        } 
    });
}

export function updateDeliveryOption(productId, deliveryOptionId){
    
    cart.forEach(item => {
        if(item.id === productId) {
            item.deliveryOptionId = deliveryOptionId;
        } 
    });

    saveToLoacalStorage();
}



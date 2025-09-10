export const cart = [];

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

}
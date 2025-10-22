import {cart, removeFromCart, calculateCartQuantatity, updateQuantity, updateDeliveryOption} from '../data/cart.js';
import {products} from '../data/products.js';
import { formatCurrency } from './utils/money.js';
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {deliveryOptions} from '../data/deliveryOptions.js';

hello();
const today = dayjs();
const newdate = today.add(7, 'day');
console.log(newdate.format('dddd,  MMMM D'));

updateCartQuantity();// initial call to set the quantity on page load

let cartItemHTML = '';
cart.forEach(cartItem => {
    const productId = cartItem.id;

    let productFound;
    products.forEach(product => {
        if(product.id === productId) {
            productFound = product; 
        }
    });

    let deliveryOptionId = cartItem.deliveryOptionId;
    let deliveryDate = '';
    deliveryOptions.forEach(option =>{
      if(option.id === deliveryOptionId){
        const todaysDate = dayjs();
        const deliveryDay = todaysDate.add(option.deliveryDays, 'day');
        deliveryDate = deliveryDay.format('dddd,  MMMM D');
      }
    });
    
    cartItemHTML  += ` <div class="cart-item-container js-cart-item-container-${productFound.id}">
            <div class="delivery-date">
              Delivery date: ${deliveryDate}
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src="${productFound.image}">

              <div class="cart-item-details">
                <div class="product-name">
                  ${productFound.name}
                </div>
                <div class="product-price">
                  $${formatCurrency(productFound.priceCents)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label js-quantity-label">${cartItem.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary js-update-quantity" data-product-id="${productFound.id}">
                    Update
                  </span>
                  <input type="number" min="1" value="${cartItem.quantity}" class="quantity-input js-quantity-input" data-product-id="${productFound.id}">
                  <span class="save-quantity-link link-primary js-save-quantity-link" data-product-id="${productFound.id}">Save</span>
                  <span class="delete-quantity-link link-primary js-delete-item" data-product-id="${productFound.id}">
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                ${deliveryOptionsHTML(productFound, cartItem)}
              </div>
            </div>
          </div>
          `;
    } );

    function deliveryOptionsHTML(productFound, cartItem){
     
      let deliveryOptionsHTML = '';

      deliveryOptions.forEach(option=>{

        const todaysDate = dayjs();
        const deliveryDate = todaysDate.add(option.deliveryDays, 'day');
        const formattedDate = deliveryDate.format('dddd,  MMMM D');

        const priceString = option.priceCents === 0 ? 'FREE Shipping' :  `${formatCurrency(option.priceCents)} - Shipping`;

        let isChecked = (cartItem.deliveryOptionId === option.id) ? 'checked' : '';

        deliveryOptionsHTML +=
         ` <div class="delivery-option js-delivery-option" 
              data-product-id="${productFound.id}" 
              data-delivery-option-id="${option.id}">
                  <input type="radio" ${isChecked}
                    class="delivery-option-input"
                    name="delivery-option-${productFound.id}">
                  <div>
                    <div class="delivery-option-date">
                      ${formattedDate}
                    </div>
                    <div class="delivery-option-price">
                      ${priceString}
                    </div>
                  </div>
                </div>`;
      });

      return deliveryOptionsHTML;
      
    }

    //console.log(cartItemHTML);
    function updateCartQuantity(){
      const cartQuantity = calculateCartQuantatity();
      document.querySelector('.js-checkout-quantity-header').innerText = `${cartQuantity} items`;
    }
     
    document.querySelector('.js-cart-summary').innerHTML = cartItemHTML;
    document.querySelectorAll('.js-delete-item').forEach(button => {
        button.addEventListener('click', () => {
            const productId = button.dataset.productId;
            //console.log(productId);
            removeFromCart(productId);
            document.querySelector(`.js-cart-item-container-${productId}`).remove();
            updateCartQuantity();// update quantity after item is removed
        });
    });

    document.querySelectorAll('.js-update-quantity').forEach(button => {
        button.addEventListener('click', () => {
            const productId = button.dataset.productId;
            document.querySelector(`.js-cart-item-container-${productId}`).classList.add('is-editing-quantity');
        });
    });

    document.querySelectorAll('.js-save-quantity-link').forEach(button => {
        button.addEventListener('click', () => {
            saveQuantity(button);// update quantity after item is updated
        });
    });

    document.querySelectorAll('.js-quantity-input').forEach(button => {
       button.addEventListener('keydown', (event) => {
            if(event.key === 'Enter'){
                saveQuantity(button);// update quantity after item is updated
            }
        });
    });

    document.querySelectorAll('.js-delivery-option').
    forEach((element) => {
      element.addEventListener('click', () => {
        const {productId, deliveryOptionId} = element.dataset;
        updateDeliveryOption(productId, deliveryOptionId);
      });
    });


function saveQuantity(button) {
  const productId = button.dataset.productId;
  console.log(productId);
  
  const newQuantity = document.querySelector('.js-quantity-input').value;
  console.log(newQuantity);
  //update quantity in cart array
  updateQuantity(productId, newQuantity);

  //update quantity on UI
  document.querySelector('.js-quantity-label').innerText = newQuantity;
  updateCartQuantity();

  document.querySelector(`.js-cart-item-container-${productId}`).classList.remove('is-editing-quantity');
}
   
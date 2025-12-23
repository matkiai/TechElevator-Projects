<template>
  <div class="cart-page">
    <h1>Your Shopping Cart</h1>

  
    <ul>
      <li v-for="item in cartItems" :key="item.id" class="cart-item">
        <router-link 
          v-if="isAuthenticated" 
          :to="'/product/' + item.id" 
          class="product-link">
          {{ item.name }}
        </router-link>
        <span v-else>{{ item.name }}</span>
        - ${{ item.price }} x {{ item.quantity }} = 
        <strong>${{ (item.price * item.quantity).toFixed(2) }}</strong>

        
        <button v-if="isAuthenticated" @click="decreaseQuantity(item)" class="remove-btn">
          ❌
        </button>
      </li>
    </ul>

    <p v-if="cartItems.length === 0">Your cart is empty.</p>

    
    <div v-if="cartItems.length > 0" class="price-summary">
      <p><strong>Subtotal:</strong> ${{ subtotal.toFixed(2) }}</p>
      <p><strong>Tax ({{ taxRate * 100 }}%):</strong> ${{ tax.toFixed(2) }}</p>
      <p><strong>Total:</strong> ${{ total.toFixed(2) }}</p>
    </div>

  
    <button v-if="cartItems.length > 0" @click="clearCart" class="clear-cart-btn">
      Clear Cart
    </button>

    <button v-if="cartItems.length > 0" @click="checkout" class="checkout-btn">
      Proceed to Checkout
    </button>
  </div>
</template>

<script>
export default {
  computed: {
    cartItems() {
      return this.$store.getters.getCart;
    },
    subtotal() {
      return this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    taxRate() {
      return 0.10; 
    },
    tax() {
      return this.subtotal * this.taxRate;
    },
    total() {
      return this.subtotal + this.tax;
    },
    isAuthenticated() {
      return !!this.$store.state.token;
    }
  },
  methods: {
    checkout() {
      if (!this.isAuthenticated) {
        alert('Please log in to proceed with checkout.');
        return;
      }
      this.$router.push('/checkout');
    },
    decreaseQuantity(item) {
      if (item.quantity > 1) {
        this.$store.dispatch('updateCartItemQuantity', { productId: item.id, quantity: item.quantity - 1 });
      } else {
        if (confirm('Remove this item from the cart?')) {
          this.$store.dispatch('removeFromCart', item.id);
        }
      }
    },
    /
    clearCart() {
      if (confirm('Are you sure you want to clear the entire cart?')) {
        this.$store.dispatch('clearCart');
      }
    }
  }
};
</script>

<style scoped>
.cart-page {
  text-align: center;
  margin-top: 20px;
}

.cart-item {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 10px 0;
}

.product-link {
  color: #007bff;
  text-decoration: none;
  font-weight: bold;
}

.product-link:hover {
  text-decoration: underline;
}

.remove-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
  color: red;
}

.remove-btn:hover {
  color: darkred;
}

.price-summary {
  margin-top: 20px;
  text-align: left;
  display: inline-block;
}

button {
  background-color: #28a745;
  color: white;
  padding: 10px 15px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #218838;
}

.clear-cart-btn {
  background-color: #dc3545;
}

.clear-cart-btn:hover {
  background-color: #c82333;
}
</style>

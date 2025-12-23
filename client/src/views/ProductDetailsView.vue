<template>
    <div class="product-details" v-if="product">
      <h1>{{ product.name }}</h1>
      <img :src="product.image" :alt="product.name" class="product-image" />
      <p>{{ product.description }}</p>
      <p><strong>Price: </strong>\${{ product.price }}</p>
  
      
      <button v-if="isLoggedIn" @click="addToCart(product)">Add to Cart</button>
  
    
      <p v-else>You must be logged in to add products to the cart.</p>
  
      
      <p v-if="cartMessage" class="cart-message">{{ cartMessage }}</p>
    </div>
  
   
    <div v-else-if="isLoading">
      <p>Loading product details...</p>
    </div>
  
    
    <div v-else>
      <p>Product not found or an error occurred.</p>
    </div>
  </template>
  
  <script>
  export default {
    props: ['id'], 
    data() {
      return {
        product: null,
        isLoading: true,
        cartMessage: null, 
      };
    },
    computed: {
      
      isLoggedIn() {
        return this.$store.state.token.length > 0; 
      },
    },
    mounted() {
      this.fetchProductDetails();
    },
    methods: {
      
      fetchProductDetails() {
        this.isLoading = true;
        fetch(`https://fakestoreapi.com/products/${this.id}`)
          .then((response) => response.json())
          .then((data) => {
            if (data) {
              this.product = data;
            } else {
              this.product = null;
            }
          })
          .catch((error) => {
            console.error('Error fetching product details:', error);
            this.product = null; 
          })
          .finally(() => {
            this.isLoading = false;
          });
      },
  
      
      addToCart(product) {
        if (this.isLoggedIn) {
          this.$store.dispatch('addToCart', product); 
          this.cartMessage = "Product added to your cart!"; 
        } else {
          alert("You must be logged in to add this product to your cart.");
        }
      },
    },
  };
  </script>
  
  <style scoped>
  .product-details {
    text-align: center;
    margin-top: 20px;
  }
  
  .product-details img {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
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
  
  
  .cart-message {
    color: #28a745; 
    font-weight: bold;
    margin-top: 10px;
    font-size: 1.2rem;
  }
  
  p {
    font-size: 1.1rem;
    margin-top: 10px;
  }
  </style>
  
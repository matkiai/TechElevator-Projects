<template>
  <div class="home">
    <div id="heading-line">
      <h1>
        Products
        <loading-spinner id="spinner" v-bind:spin="isLoading" />
      </h1>
    </div>

    
    <div v-if="isLoading">
      <p>Loading products...</p>
    </div>

    
    <div v-else>
      <div v-if="products.length > 0">
        
        <div class="view-toggle">
          <font-awesome-icon
            v-bind:class="{ 'view-icon': true, active: cardView }"
            v-on:click="cardView = true"
            icon="fa-solid fa-grip"
            title="View tiles"
          />
          <font-awesome-icon
            v-bind:class="{ 'view-icon': true, active: !cardView }"
            v-on:click="cardView = false"
            icon="fa-solid fa-table"
            title="View table"
          />
        </div>

        
        <div v-if="cardView" class="product-grid">
          <div v-for="product in products" :key="product.id" class="product-card">
            <img :src="product.image" :alt="product.name" class="product-image" />
            <h3>{{ product.name }}</h3>
            <router-link :to="{ name: 'ProductDetails', params: { id: product.id } }">{{ product.name }}</router-link>
            <p>{{ product.description }}</p>
            <p>\${{ product.price }}</p>
            
            
            <font-awesome-icon 
              icon="fa-solid fa-cart-shopping" 
              @click="handleCartClick(product)"
              title="Add to Cart"
              class="cart-icon"
            />
            
          
            <button v-if="isLoggedIn" @click="addToCart(product)">
              Add to Cart
            </button>

          
            <p v-else>You must be logged in to add to cart.</p>
          </div>
        </div>

        
        <table v-else class="product-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in products" :key="product.id">
              <td>{{ product.name }}</td>
              <td>{{ product.description }}</td>
              <td>\${{ product.price }}</td>
              <td>
                
                <font-awesome-icon 
                  icon="fa-solid fa-cart-shopping" 
                  @click="handleCartClick(product)"
                  title="Add to Cart"
                  class="cart-icon"
                />
                <button v-if="isLoggedIn" @click="addToCart(product)">
                  Add to Cart
                </button>
                <p v-else>You must be logged in to add to cart.</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      
      <div v-else>
        <p>No products available at the moment. Please check back later!</p>
      </div>
    </div>

    
    <p v-if="!isLoggedIn" id="login-message">
      You can browse products anonymously. However, you need to
      <router-link to="/login">Login</router-link> to add items to your shopping cart.
    </p>
  </div>
</template>

<script>
import LoadingSpinner from "../components/LoadingSpinner.vue"; 

export default {
  components: {
    LoadingSpinner
  },
  data() {
    return {
      products: [], 
      isLoading: true, 
      cardView: true, 
      message: '',
    };
  },

  computed: {
    isLoggedIn() {
      return this.$store.state.token.length > 0; 
    }
  },

  mounted() {
    this.fetchProducts(); 
  },

  methods: {
  
  fetchProducts() {
    this.isLoading = true;
    fetch('https://fakestoreapi.com/products') 
      .then(response => response.json())  
      .then(data => {
        this.products = data;  
      })
      .catch(error => {
        console.error("Error fetching products:", error);  
      })
      .finally(() => {
        this.isLoading = false;  
      });
  },

  
  handleCartClick(product) {
    if (this.isLoggedIn) {
      this.addToCart(product); 
    } else {
      alert("You need to log in to add products to the cart.");
    }
  },

  
  addToCart(product) {
    this.$store.dispatch('addToCart', product); 

  
    this.message = `${product.name} has been added to your cart!`;

    
    setTimeout(() => {
      this.message = '';
    }, 3000);
  }
}

};
</script>

<style scoped>
#spinner {
  color: green;
}

.view-toggle {
  display: flex;
  justify-content: flex-start;
  gap: 1rem;
  margin-bottom: 20px;
}

.view-icon {
  font-size: 1.5rem;
  cursor: pointer;
}

.view-icon.active {
  color: green;
}

.view-icon:not(.active):hover {
  color: #007bff;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

.product-card {
  border: 1px solid #ddd;
  padding: 20px;
  text-align: center;
  background-color: white;
  border-radius: 8px;
}

.product-card img {
  max-width: 100%;
  height: auto;
  border-radius: 8px;
}

.product-table {
  width: 100%;
  border-collapse: collapse;
}

.product-table th, .product-table td {
  padding: 12px;
  border: 1px solid #ddd;
  text-align: left;
}

.product-table th {
  background-color: #f4f4f4;
}

.product-table tr:hover {
  background-color: #f1f1f1;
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

#login-message {
  margin-top: 20px;
  font-size: 1rem;
}


.cart-icon {
  font-size: 1.5rem;
  cursor: pointer;
  margin-top: 10px;
}

.cart-icon:hover {
  color: #28a745;
}
</style>

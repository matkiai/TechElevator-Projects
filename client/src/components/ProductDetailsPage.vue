<template>
  <div class="product-details" v-if="product">
    <h1>{{ product.name }}</h1>
    <img :src="product.image" :alt="product.name" class="product-image" />
    <p>{{ product.description }}</p>
    <p><strong>Price:</strong> \${{ product.price }}</p>
    <button @click="addToCart(product)">Add to Cart</button>
  </div>

  
  <div v-else>
    <p v-if="isLoading">Loading product details...</p>
    <p v-else-if="error">
      Error loading product details. <button @click="fetchProductDetails">Try Again</button>
    </p>
  </div>
</template>

<script>
export default {
  props: ['id'], 
  data() {
    return {
      product: null, 
      isLoading: true, 
      error: false, 
    };
  },
  mounted() {
    this.fetchProductDetails();
  },
  methods: {
    
    fetchProductDetails() {
      this.isLoading = true; 
      this.error = false; 
      
      fetch(`https://fakestoreapi.com/products/${this.id}`)
        .then(response => {
          if (!response.ok) {
            throw new Error("Failed to fetch product details");
          }
          return response.json();
        })
        .then(data => {
          this.product = data; 
        })
        .catch(error => {
          console.error("Error fetching product details:", error);
          this.error = true; 
        })
        .finally(() => {
          this.isLoading = false; 
        });
    },

    
    addToCart(product) {
      this.$store.dispatch('addToCart', product); 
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

p {
  font-size: 1.1rem;
  margin-top: 10px;
}

button {
  background-color: #007bff;
  color: white;
  margin-top: 10px;
  padding: 10px;
  cursor: pointer;
}

button:hover {
  background-color: #0056b3;
}
</style>

<template>
  <div id="cart-app">
    
    <header>
      <h1>SSGeek Online Store</h1>
    </header>

    
    <nav>
      <router-link v-bind:to="{ name: 'home' }">Home</router-link>
      <router-link v-bind:to="{ name: 'products' }">Products</router-link>
      <router-link v-bind:to="{ name: 'cart' }">Cart</router-link>
      <router-link v-bind:to="{ name: 'checkout' }">Checkout</router-link>
      
    
      <router-link v-bind:to="{ name: 'logout' }" v-if="$store.state.token">Logout</router-link>
      <router-link v-bind:to="{ name: 'login' }" v-else>Login</router-link>
    </nav>

    
    <main>
      <router-view />
    </main>

    
    <footer>
      <p>&copy; 2025 SSGeek. All Rights Reserved.</p>
    </footer>
  </div>
</template>

<style scoped>
#cart-app {
  font-family: Arial, sans-serif;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

header {
  background-color: #333;
  color: white;
  padding: 1rem;
  text-align: center;
}

nav {
  background-color: #444;
  padding: 0.5rem;
}

nav a {
  color: white;
  margin: 0 10px;
  text-decoration: none;
}

nav a:hover {
  text-decoration: underline;
}

footer {
  background-color: #333;
  color: white;
  padding: 1rem;
  text-align: center;
  margin-top: auto;
}

main {
  flex-grow: 1;
  padding: 2rem;
}
</style>

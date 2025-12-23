import { createStore as _createStore } from 'vuex';
import axios from 'axios';

export function createStore(currentToken, currentUser) {
  let store = _createStore({
    state: {
      token: currentToken || '',
      user: currentUser || {},
      cart: JSON.parse(localStorage.getItem('cart')) || [], 
    },
    mutations: {
      SET_AUTH_TOKEN(state, token) {
        state.token = token;
        localStorage.setItem('token', token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      },
      SET_USER(state, user) {
        state.user = user;
        localStorage.setItem('user', JSON.stringify(user));
      },
      LOGOUT(state) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        state.token = '';
        state.user = {};
        state.cart = []; 
        localStorage.removeItem('cart');
        axios.defaults.headers.common = {};
      },
      ADD_TO_CART(state, product) {
        const existingProduct = state.cart.find(item => item.id === product.id);
        if (existingProduct) {
          existingProduct.quantity++;
        } else {
          state.cart.push({ ...product, quantity: 1 });
        }
        localStorage.setItem('cart', JSON.stringify(state.cart)); 
      },
      REMOVE_FROM_CART(state, productId) {
        state.cart = state.cart.filter(item => item.id !== productId);
        localStorage.setItem('cart', JSON.stringify(state.cart));
      },
      CLEAR_CART(state) {
        state.cart = [];
        localStorage.removeItem('cart');
      },
      UPDATE_CART_ITEM_QUANTITY(state, { productId, quantity }) {
        const product = state.cart.find(item => item.id === productId);
        if (product && quantity > 0) { 
          product.quantity = quantity;
          localStorage.setItem('cart', JSON.stringify(state.cart));
        }
      },
      SET_CART(state, cart) {
        state.cart = cart;
        localStorage.setItem('cart', JSON.stringify(cart));
      }
    },
    actions: {
      addToCart({ commit }, product) {
        commit('ADD_TO_CART', product);
      },
      removeFromCart({ commit }, productId) {
        if (confirm('Are you sure you want to remove this item?')) {
          commit('REMOVE_FROM_CART', productId);
        }
      },
      clearCart({ commit }) {
        if (confirm('Are you sure you want to clear the cart?')) {
          commit('CLEAR_CART');
        }
      },
      updateCartItemQuantity({ commit }, { productId, quantity }) {
        commit('UPDATE_CART_ITEM_QUANTITY', { productId, quantity });
      },
      loadCart({ commit }) {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          commit('SET_CART', JSON.parse(savedCart));
        }
      }
    },
    getters: {
      getCart(state) {
        return state.cart;
      },
      getTotalItemsInCart(state) {
        return state.cart.reduce((total, item) => total + item.quantity, 0);
      },
      getTotalPrice(state) {
        return state.cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
      }
    }
  });

  return store;
}

import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = 'favorites';

export const favoritesService = {
  // Get all favorites
  getFavorites: async () => {
    try {
      const favorites = await AsyncStorage.getItem(FAVORITES_KEY);
      return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
      console.error('Error getting favorites:', error);
      return [];
    }
  },

  // Add product to favorites
  addToFavorites: async (product) => {
    try {
      const favorites = await favoritesService.getFavorites();
      const isAlreadyFavorite = favorites.some(fav => fav.id === product.id);
      
      if (!isAlreadyFavorite) {
        const updatedFavorites = [...favorites, product];
        await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
        return updatedFavorites;
      }
      return favorites;
    } catch (error) {
      console.error('Error adding to favorites:', error);
      throw error;
    }
  },

  // Remove product from favorites
  removeFromFavorites: async (productId) => {
    try {
      const favorites = await favoritesService.getFavorites();
      const updatedFavorites = favorites.filter(fav => fav.id !== productId);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
      return updatedFavorites;
    } catch (error) {
      console.error('Error removing from favorites:', error);
      throw error;
    }
  },

  // Check if product is favorite
  isFavorite: async (productId) => {
    try {
      const favorites = await favoritesService.getFavorites();
      return favorites.some(fav => fav.id === productId);
    } catch (error) {
      console.error('Error checking favorite status:', error);
      return false;
    }
  },

  // Toggle favorite status
  toggleFavorite: async (product) => {
    try {
      const isFavorite = await favoritesService.isFavorite(product.id);
      if (isFavorite) {
        return await favoritesService.removeFromFavorites(product.id);
      } else {
        return await favoritesService.addToFavorites(product);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      throw error;
    }
  },
};

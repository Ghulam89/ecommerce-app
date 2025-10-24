import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import HeartIcon from 'react-native-heroicons/outline/HeartIcon';
import HeartIconSolid from 'react-native-heroicons/solid/HeartIcon';
import StarIcon from 'react-native-heroicons/solid/StarIcon';
import { favoritesService } from '../services/favoritesService';
import { colors, shadows, borderRadius, spacing } from '../utils/theme';

const { width } = Dimensions.get('window');
const cardWidth = (width - 60) / 2; // 2 columns with padding

const ProductCard = ({ product, onPress, onFavoriteToggle, refreshKey }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    checkFavoriteStatus();
  }, [product.id, refreshKey]);

  const checkFavoriteStatus = async () => {
    const favorite = await favoritesService.isFavorite(product.id);
    setIsFavorite(favorite);
  };

  const handleFavoritePress = async () => {
    try {
      await favoritesService.toggleFavorite(product);
      const newFavoriteStatus = await favoritesService.isFavorite(product.id);
      setIsFavorite(newFavoriteStatus);
      if (onFavoriteToggle) {
        onFavoriteToggle(product.id, newFavoriteStatus);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    }
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => onPress(product)}
      activeOpacity={0.9}
    >
      <View style={styles.imageContainer}>
        <View style={styles.imageWrapper}>
          <Image source={{ uri: product.image }} style={styles.image} />
        </View>
        
        {/* Gradient overlay for better contrast */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.03)']}
          style={styles.imageGradient}
        />
        
        {/* Favorite Button with gradient background */}
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={handleFavoritePress}
          activeOpacity={0.8}
        >
          {isFavorite ? (
            <HeartIconSolid size={18} color={colors.secondary} />
          ) : (
            <HeartIcon size={18} color={colors.textSecondary} />
          )}
        </TouchableOpacity>

        {/* Rating Badge */}
        {product.rating && (
          <View style={styles.ratingBadge}>
            <StarIcon size={10} color={colors.warning} />
            <Text style={styles.ratingText}>
              {product.rating.rate?.toFixed(1) || '0.0'}
            </Text>
          </View>
        )}
      </View>
      
      <View style={styles.content}>
        <Text style={styles.category} numberOfLines={1}>
          {product.category}
        </Text>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        
        <View style={styles.footer}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>${product.price}</Text>
          </View>
          
          {/* Add to cart icon with gradient */}
          <TouchableOpacity style={styles.addButton} activeOpacity={0.8}>
            <LinearGradient
              colors={[colors.primary, colors.primaryLight]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.addButtonGradient}
            >
              <Text style={styles.addButtonText}>+</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: cardWidth,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.lg,
    ...shadows.medium,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    height: 180,
    backgroundColor: colors.surfaceLight,
  },
  imageWrapper: {
    width: '100%',
    height: '100%',
    padding: spacing.md,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  imageGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 60,
  },
  favoriteButton: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.round,
    padding: spacing.sm,
    ...shadows.small,
  },
  ratingBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    ...shadows.small,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textPrimary,
    marginLeft: 3,
  },
  content: {
    padding: spacing.md,
  },
  category: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
    lineHeight: 18,
    height: 36, // Fixed height for 2 lines
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  priceContainer: {
    flex: 1,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.sm,
    overflow: 'hidden',
  },
  addButtonGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textWhite,
    marginTop: -2,
  },
});

export default ProductCard;

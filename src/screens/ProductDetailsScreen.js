import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Alert,
  StatusBar,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import HeartIcon from 'react-native-heroicons/outline/HeartIcon';
import HeartIconSolid from 'react-native-heroicons/solid/HeartIcon';
import ShoppingCartIcon from 'react-native-heroicons/outline/ShoppingCartIcon';
import StarIcon from 'react-native-heroicons/solid/StarIcon';
import TruckIcon from 'react-native-heroicons/outline/TruckIcon';
import ShieldCheckIcon from 'react-native-heroicons/outline/ShieldCheckIcon';
import CheckCircleIcon from 'react-native-heroicons/solid/CheckCircleIcon';
import XMarkIcon from 'react-native-heroicons/outline/XMarkIcon';
import { favoritesService } from '../services/favoritesService';
import { colors, spacing, borderRadius, shadows } from '../utils/theme';

const { width } = Dimensions.get('window');

const ProductDetailsScreen = () => {
  const route = useRoute();
  const { product } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [showCartModal, setShowCartModal] = useState(false);

  useEffect(() => {
    checkFavoriteStatus();
  }, [product.id]);

  const checkFavoriteStatus = async () => {
    const favorite = await favoritesService.isFavorite(product.id);
    setIsFavorite(favorite);
  };

  const handleFavoritePress = async () => {
    try {
      await favoritesService.toggleFavorite(product);
      const newFavoriteStatus = await favoritesService.isFavorite(product.id);
      setIsFavorite(newFavoriteStatus);
    } catch (error) {
      Alert.alert('Error', 'Failed to update favorites');
      console.error('Error toggling favorite:', error);
    }
  };

  const handleAddToCart = () => {
    setShowCartModal(true);
  };

  const handleQuantityChange = (type) => {
    if (type === 'increase') {
      setQuantity(prev => prev + 1);
    } else if (type === 'decrease' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const sizes = ['XS', 'S', 'M', 'L', 'XL'];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />
      
      <ScrollView 
        showsVerticalScrollIndicator={false} 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Product Image Section */}
        <View style={styles.imageSection}>
          <View style={styles.imageContainer}>
            <Image source={{ uri: product.image }} style={styles.image} />
            
            {/* Floating Action Buttons */}
            <TouchableOpacity
              style={styles.favoriteButton}
              onPress={handleFavoritePress}
              activeOpacity={0.8}
            >
              {isFavorite ? (
                <HeartIconSolid size={24} color={colors.secondary} />
              ) : (
                <HeartIcon size={24} color={colors.textSecondary} />
              )}
            </TouchableOpacity>

            {/* Discount Badge */}
            {product.rating?.rate >= 4.5 && (
              <View style={styles.discountBadge}>
                <LinearGradient
                  colors={[colors.secondary, colors.secondaryLight]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.discountGradient}
                >
                  <Text style={styles.discountText}>TOP RATED</Text>
                </LinearGradient>
              </View>
            )}
          </View>
        </View>

        {/* Product Info Section */}
        <View style={styles.contentSection}>
          {/* Category Badge */}
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{product.category}</Text>
          </View>

          {/* Title and Rating */}
          <Text style={styles.title}>{product.title}</Text>
          
          {product.rating && (
            <View style={styles.ratingContainer}>
              <View style={styles.ratingBox}>
                <StarIcon size={18} color={colors.warning} />
                <Text style={styles.ratingText}>
                  {product.rating.rate?.toFixed(1)}
                </Text>
              </View>
              <Text style={styles.reviewCount}>
                ({product.rating.count} reviews)
              </Text>
            </View>
          )}

          {/* Price Section */}
          <View style={styles.priceSection}>
            <View>
              <Text style={styles.priceLabel}>Price</Text>
              <Text style={styles.price}>${product.price}</Text>
            </View>
            
            {/* Quantity Selector */}
            <View style={styles.quantityContainer}>
              <Text style={styles.quantityLabel}>Quantity</Text>
              <View style={styles.quantitySelector}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => handleQuantityChange('decrease')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.quantityButtonText}>−</Text>
                </TouchableOpacity>
                <View style={styles.quantityValueContainer}>
                  <Text style={styles.quantityValue}>{quantity}</Text>
                </View>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => handleQuantityChange('increase')}
                  activeOpacity={0.7}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Size Selection */}
          <View style={styles.sizeSection}>
            <Text style={styles.sectionLabel}>Select Size</Text>
            <View style={styles.sizeButtons}>
              {sizes.map((size) => (
                <TouchableOpacity
                  key={size}
                  activeOpacity={0.8}
                  onPress={() => setSelectedSize(size)}
                >
                  {selectedSize === size ? (
                    <LinearGradient
                      colors={[colors.primary, colors.primaryLight]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.sizeButton}
                    >
                      <Text style={styles.sizeButtonTextActive}>{size}</Text>
                    </LinearGradient>
                  ) : (
                    <View style={styles.sizeButtonInactive}>
                      <Text style={styles.sizeButtonText}>{size}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Features */}
          <View style={styles.featuresSection}>
            <View style={styles.featureItem}>
              <View style={styles.featureIconContainer}>
                <TruckIcon size={20} color={colors.primary} />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Free Delivery</Text>
                <Text style={styles.featureSubtitle}>On orders over $50</Text>
              </View>
            </View>
            
            <View style={styles.featureItem}>
              <View style={styles.featureIconContainer}>
                <ShieldCheckIcon size={20} color={colors.success} />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Secure Payment</Text>
                <Text style={styles.featureSubtitle}>100% protected</Text>
              </View>
            </View>
          </View>

          {/* Description */}
          <View style={styles.descriptionSection}>
            <Text style={styles.sectionLabel}>Description</Text>
            <Text style={styles.description}>{product.description}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <SafeAreaView style={styles.bottomBar} edges={['bottom']}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total Price</Text>
          <Text style={styles.totalPrice}>
            ${(product.price * quantity).toFixed(2)}
          </Text>
        </View>
        
        <TouchableOpacity 
          style={styles.addToCartButton} 
          onPress={handleAddToCart}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={[colors.primary, colors.primaryLight]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.addToCartGradient}
          >
            <ShoppingCartIcon size={22} color={colors.textWhite} />
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </LinearGradient>
        </TouchableOpacity>
      </SafeAreaView>

      {/* Add to Cart Success Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={showCartModal}
        onRequestClose={() => setShowCartModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalIconContainer}>
                <CheckCircleIcon size={40} color={colors.success} />
              </View>
              <TouchableOpacity 
                style={styles.modalCloseButton}
                onPress={() => setShowCartModal(false)}
                activeOpacity={0.8}
              >
                <XMarkIcon size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            <Text style={styles.modalTitle}>Added to Cart! 🎉</Text>
            <Text style={styles.modalMessage}>
              {quantity}x {product.title} has been added to your cart
            </Text>
            
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalContinueButton}
                onPress={() => setShowCartModal(false)}
                activeOpacity={0.8}
              >
                <Text style={styles.modalContinueText}>Continue</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.modalViewCartButton}
                onPress={() => setShowCartModal(false)}
                activeOpacity={0.9}
              >
                <LinearGradient
                  colors={[colors.primary, colors.primaryLight]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.modalViewCartGradient}
                >
                  <ShoppingCartIcon size={16} color={colors.textWhite} />
                  <Text style={styles.modalViewCartText}>View Cart</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20, // Extra padding for bottom action bar
  },
  imageSection: {
    backgroundColor: colors.surface,
    paddingBottom: spacing.xxl,
  },
  imageContainer: {
    position: 'relative',
    height: 380,
    backgroundColor: colors.surfaceLight,
    padding: spacing.xxl,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  favoriteButton: {
    position: 'absolute',
    top: spacing.lg,
    right: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.round,
    padding: spacing.md,
    ...shadows.medium,
  },
  discountBadge: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    ...shadows.medium,
  },
  discountGradient: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  discountText: {
    color: colors.textWhite,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  contentSection: {
    padding: spacing.xl,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    marginBottom: spacing.md,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textWhite,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
    lineHeight: 32,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    marginRight: spacing.sm,
    ...shadows.small,
  },
  ratingText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    marginLeft: spacing.xs,
  },
  reviewCount: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  priceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.xl,
    ...shadows.small,
  },
  priceLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    fontWeight: '500',
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.primary,
  },
  quantityContainer: {
    alignItems: 'flex-end',
  },
  quantityLabel: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    fontWeight: '500',
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    padding: 4,
  },
  quantityButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.sm,
  },
  quantityButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  quantityValueContainer: {
    paddingHorizontal: spacing.lg,
  },
  quantityValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  sizeSection: {
    marginBottom: spacing.xl,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  sizeButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  sizeButton: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    marginRight: spacing.md,
    marginBottom: spacing.sm,
    minWidth: 56,
    alignItems: 'center',
    ...shadows.small,
  },
  sizeButtonInactive: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    marginRight: spacing.md,
    marginBottom: spacing.sm,
    minWidth: 56,
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.border,
  },
  sizeButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  sizeButtonTextActive: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textWhite,
  },
  featuresSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  featureItem: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    marginHorizontal: spacing.xs,
    ...shadows.small,
  },
  featureIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 2,
  },
  featureSubtitle: {
    fontSize: 11,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  descriptionSection: {
    marginBottom: spacing.xxl,
  },
  description: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 24,
    fontWeight: '400',
  },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    paddingBottom: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...shadows.large,
  },
  totalContainer: {
    flex: 1,
    marginRight: spacing.lg,
  },
  totalLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    fontWeight: '500',
  },
  totalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  addToCartButton: {
    flex: 1.2,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.premium,
  },
  addToCartGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
  },
  addToCartText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textWhite,
    marginLeft: spacing.sm,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    width: '100%',
    maxWidth: 400,
    ...shadows.large,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  modalIconContainer: {
    width: 64,
    height: 64,
    backgroundColor: '#E8F5E9',
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCloseButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  modalMessage: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.xl,
  },
  modalActions: {
    flexDirection: 'row',
    marginTop: spacing.sm,
  },
  modalContinueButton: {
    flex: 1,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  modalContinueText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  modalViewCartButton: {
    flex: 1,
    borderRadius: borderRadius.lg,
    marginLeft: spacing.sm,
    ...shadows.medium,
  },
  modalViewCartGradient: {
    flexDirection: 'row',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.lg,
  },
  modalViewCartText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textWhite,
    marginLeft: spacing.xs,
  },
});

export default ProductDetailsScreen;

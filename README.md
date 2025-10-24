# E-Commerce React Native App

A modern, responsive e-commerce mobile application built with React Native, featuring product browsing, search functionality, favorites management, and detailed product views.

## Features

### Core Features (70 Marks)
- ✅ **Home Screen (15 Marks)**: Display products from FakeStore API with image, title, and price
- ✅ **Search & Filter (10 Marks)**: Search products by name and filter by category
- ✅ **Favorites Feature (10 Marks)**: Mark/unmark products as favorites with AsyncStorage persistence
- ✅ **Product Details Screen (10 Marks)**: Detailed view with full description and image
- ✅ **UI/UX Design & Responsiveness (15 Marks)**: Clean, responsive layout for Android and iOS
- ✅ **Code Quality & Architecture (10 Marks)**: Functional components, React Hooks, proper folder structure

### Additional Features
- Modern Material Design UI
- Smooth navigation with React Navigation
- Persistent favorites storage
- Category-based filtering
- Responsive grid layout
- Loading states and error handling

## Screenshots

The app includes:
- **Home Screen**: Product grid with search and category filters
- **Product Details**: Detailed product view with size selection and add to cart
- **Favorites**: Saved products with persistent storage
- **Cart**: Shopping cart functionality (basic implementation)

## Installation & Setup

### Prerequisites
- Node.js (>= 18)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecom-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup (macOS only)**
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Run the application**

   **For Android:**
   ```bash
   npm run android
   ```

   **For iOS:**
   ```bash
   npm run ios
   ```

5. **Start Metro bundler**
   ```bash
   npm start
   ```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── ProductCard.js   # Product card component
├── screens/            # Screen components
│   ├── HomeScreen.js    # Main product listing screen
│   ├── ProductDetailsScreen.js  # Product detail view
│   ├── FavoritesScreen.js       # Favorites management
│   └── CartScreen.js            # Shopping cart
├── services/           # API and data services
│   ├── productService.js        # FakeStore API integration
│   └── favoritesService.js      # AsyncStorage favorites management
└── utils/              # Utility functions
```

## API Integration

The app uses the [FakeStore API](https://fakestoreapi.com/) for product data:
- **Base URL**: `https://fakestoreapi.com`
- **Endpoints**:
  - `GET /products` - Fetch all products
  - `GET /products/category/{category}` - Fetch products by category
  - `GET /products/{id}` - Fetch single product
  - `GET /products/categories` - Fetch all categories

## Key Technologies

- **React Native 0.80.2**
- **React Navigation 7.x** - Navigation and routing
- **AsyncStorage** - Local data persistence
- **Axios** - HTTP client for API calls
- **React Native Heroicons** - Icon library
- **React Hooks** - State management and lifecycle

## Features Implementation

### 1. Home Screen
- Fetches products from FakeStore API
- Displays products in responsive 2-column grid
- Search functionality with real-time filtering
- Category-based filtering
- Loading states and error handling

### 2. Search & Filter
- Real-time search by product name
- Category filtering (All, Electronics, Jewelry, Men's Clothing, Women's Clothing)
- Combined search and filter functionality

### 3. Favorites Management
- Add/remove products from favorites
- Persistent storage using AsyncStorage
- Heart icon toggle with visual feedback
- Dedicated favorites screen

### 4. Product Details
- Full product information display
- Image gallery support
- Size selection (S, M, L, XL)
- Add to cart functionality
- Rating and review information

### 5. Responsive Design
- Flexbox-based layouts
- Responsive grid system
- Cross-platform compatibility
- Modern Material Design principles

## Development Notes

### Code Quality
- Functional components with React Hooks
- Proper error handling and loading states
- Clean, readable code structure
- Reusable components
- Consistent naming conventions

### Performance Optimizations
- FlatList for efficient rendering
- Image optimization
- Lazy loading of product data
- Memoization where appropriate

## Testing

The app can be tested on:
- **Android**: Physical device or emulator
- **iOS**: Physical device or simulator (macOS only)

### Test Scenarios
1. Browse products on home screen
2. Search for specific products
3. Filter by categories
4. Add/remove favorites
5. View product details
6. Navigate between screens

## Future Enhancements

- Shopping cart functionality
- User authentication
- Order management
- Payment integration
- Push notifications
- Offline support
- Product reviews and ratings

## Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx react-native start --reset-cache
   ```

2. **Android build issues**
   ```bash
   cd android
   ./gradlew clean
   cd ..
   ```

3. **iOS build issues**
   ```bash
   cd ios
   pod install
   cd ..
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please contact [your-email@example.com]
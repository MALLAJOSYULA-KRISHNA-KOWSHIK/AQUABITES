# Firebase Integration Guide

## Overview
AquaBites now uses Firebase for all backend operations, including database, authentication, storage, and analytics. This replaces the previous Render API setup.

## Firebase Services Configured

### 1. **Firestore Database** (`db`)
- NoSQL database for storing products, orders, and user data
- Real-time data synchronization
- Scalable and reliable

### 2. **Firebase Authentication** (`auth`)
- User sign-up and login
- Social authentication support
- Secure session management

### 3. **Firebase Storage** (`storage`)
- Store product images and user uploads
- CDN delivery with fast global access
- File management and versioning

### 4. **Firebase Analytics** (`analytics`)
- Track user behavior and engagement
- Performance monitoring
- User insights

## Environment Variables

Configure these in your `.env` file:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_bucket.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=1:your_app_id:web:your_web_id
VITE_FIREBASE_MEASUREMENT_ID=G-your_measurement_id
```

## Database Service Functions

Located in `src/services/firebaseDb.ts`:

### Products
- `getAllProducts()` - Fetch all products
- `getProductById(id)` - Get single product
- `getProductsByCategory(category)` - Filter by category
- `searchProducts(term)` - Search by name
- `addProduct(data)` - Create new product
- `updateProduct(id, data)` - Update product
- `deleteProduct(id)` - Delete product

### Example Usage

```typescript
import { getAllProducts, addProduct } from '@/services/firebaseDb';

// Fetch products
const products = await getAllProducts();

// Add new product
const productId = await addProduct({
  name: 'Fresh Salmon',
  price: 450,
  category: 'fish',
  image: 'salmon.jpg',
  inStock: true,
  freshness: 'Ultra Fresh',
  description: 'Premium salmon'
});
```

## File Structure

```
src/
├── config/
│   └── firebase.ts          # Firebase initialization
├── services/
│   └── firebaseDb.ts        # Database operations
└── components/
    └── ProductGrid.tsx      # Uses Firebase data
```

## Firestore Collection Schema

### Products Collection
```
{
  id: string,
  name: string,
  price: number,
  category: string,
  image: string,
  inStock: boolean,
  freshness: string,
  description: string,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## Migration Notes

- Removed Render backend API (`https://aquabites-v2ui.onrender.com`)
- All data now stored in Firestore
- Static fallback data still available in `src/data/products.ts`
- ProductGrid component ready to fetch from Firebase

## Next Steps

1. Set up Firestore rules in Firebase Console
2. Create product collection in Firestore
3. Update ProductGrid to use Firebase services
4. Implement authentication if needed
5. Set up Firebase security rules

## Resources

- [Firebase Docs](https://firebase.google.com/docs)
- [Firestore Guide](https://firebase.google.com/docs/firestore)
- [Firebase Authentication](https://firebase.google.com/docs/auth)

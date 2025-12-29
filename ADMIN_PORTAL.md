# Firebase Admin Portal Guide

## Overview
The admin portal is a Firebase-powered management system for AquaBites products. It features user authentication, product CRUD operations, and real-time data sync with Firestore.

## Access Admin Portal
Navigate to: `http://localhost:5173/admin` (or your deployment URL + `/admin`)

## Features

### 🔐 Authentication
- **Firebase Authentication** - Secure email/password login
- **Register** - Create new admin accounts
- **Auto-logout** - Session management

### 📊 Dashboard
- **Statistics** - Total products, in-stock count, out-of-stock count, total inventory value
- **Product Management** - View all products in a responsive table
- **Quick Actions** - Edit or delete products directly

### ➕ Product Management

#### Add New Product
1. Click "Add New Product" button
2. Fill in product details:
   - Product Name
   - Price (₹)
   - Category (Fish, Prawns, Crab, Others)
   - Freshness (Fresh Today, Caught Yesterday, Sold Out)
   - Origin
   - Stock Status
   - Image URL
   - Description
3. Click "Add Product"

#### Edit Product
1. Click "Edit" button on product row
2. Modify product details
3. Click "Update Product"

#### Delete Product
1. Click delete icon on product row
2. Confirm deletion in the dialog
3. Product is permanently removed from Firestore

## Firestore Setup

### Collection Structure
```
products/
├── productId1/
│   ├── name: "Fresh Salmon"
│   ├── price: 450
│   ├── category: "fish"
│   ├── image: "url"
│   ├── inStock: true
│   ├── freshness: "fresh_today"
│   ├── origin: "Bay of Bengal"
│   ├── description: "..."
│   ├── createdAt: Timestamp
│   └── updatedAt: Timestamp
└── productId2/
    └── ...
```

### Firebase Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Products - Anyone can read, only authenticated users can write
    match /products/{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## Database Functions

Located in `src/services/firebaseDb.ts`:

```typescript
// Get all products
const products = await getAllProducts();

// Get product by ID
const product = await getProductById('productId');

// Get products by category
const fishProducts = await getProductsByCategory('fish');

// Search products
const results = await searchProducts('salmon');

// Add product
const productId = await addProduct({
  name: 'Fresh Fish',
  price: 500,
  // ... other fields
});

// Update product
await updateProduct('productId', {
  price: 550,
  inStock: false
});

// Delete product
await deleteProduct('productId');
```

## File Structure

```
src/
├── pages/
│   └── Admin.tsx                 # Admin page container
├── components/
│   ├── AdminLogin.tsx            # Login/Register form
│   ├── AdminDashboard.tsx        # Main dashboard
│   └── ProductForm.tsx           # Add/Edit product form
├── services/
│   ├── adminAuth.ts              # Firebase auth functions
│   └── firebaseDb.ts             # Firestore operations
└── config/
    └── firebase.ts               # Firebase config
```

## Environment Variables

Required in `.env`:
```
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_AUTH_DOMAIN=your_domain
VITE_FIREBASE_PROJECT_ID=your_project
VITE_FIREBASE_STORAGE_BUCKET=your_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

## Workflow

### For First-Time Admin Setup:
1. Go to `/admin`
2. Click "Create new account"
3. Enter email and password
4. You're now registered as an admin
5. Login with the same credentials
6. Start adding products

### Regular Usage:
1. Go to `/admin`
2. Login with email/password
3. View dashboard with statistics
4. Manage products (add, edit, delete)
5. Logout when done

## Security Notes

⚠️ **Important:**
- Change default Firestore rules to restrict admin access
- Only authenticated users should be able to write to the database
- Consider adding admin-only custom claims in Firebase Console
- Store sensitive credentials in environment variables only

## Troubleshooting

### Products not loading?
- Check Firebase connection in browser console
- Verify Firestore database exists
- Ensure products collection has data

### Can't login?
- Verify Firebase auth is enabled in Firebase Console
- Check .env variables are correct
- Clear browser cache and try again

### Image URLs not displaying?
- Ensure URLs are publicly accessible
- Use HTTPS URLs only
- Consider using Firebase Storage for product images

## Future Enhancements

- [ ] Image upload to Firebase Storage
- [ ] Bulk product import/export
- [ ] Order management system
- [ ] Admin user management
- [ ] Activity logs
- [ ] Analytics dashboard
- [ ] Multi-admin support with roles

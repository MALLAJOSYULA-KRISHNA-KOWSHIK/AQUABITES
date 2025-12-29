import { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Plus, Edit2, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Product } from '@/data/products';
import { addProduct, updateProduct, deleteProduct } from '@/services/firebaseDb';

interface ProductFormProps {
  product?: Product;
  onSave: () => void;
  onCancel: () => void;
}

export const ProductForm = ({ product, onSave, onCancel }: ProductFormProps) => {
  const [formData, setFormData] = useState<Partial<Product>>(
    product || {
      name: '',
      price: 0,
      category: 'fish',
      image: '',
      inStock: true,
      freshness: 'fresh_today',
      description: '',
    }
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field: keyof Product, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload: Omit<Product, 'id'> = {
        name: formData.name || '',
        price: Number(formData.price) || 0,
        category: (formData.category as Product['category']) || 'fish',
        inStock: formData.inStock ?? true,
        freshness: (formData.freshness as Product['freshness']) || 'fresh_today',
        description: formData.description || '',
        image_url: formData.image_url || formData.image || '',
      } as Omit<Product, 'id'>;

      if (product?.id) {
        await updateProduct(product.id, payload);
      } else {
        await addProduct(payload);
      }
      onSave();
    } catch (err: any) {
      setError(err.message || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg p-6 shadow-lg"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">
          {product ? 'Edit Product' : 'Add New Product'}
        </h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Product Name</Label>
            <Input
              id="name"
              type="text"
              placeholder="e.g., Fresh Salmon"
              value={formData.name || ''}
              onChange={(e) => handleChange('name', e.target.value)}
              required
            />
          </div>

          <div>
            <Label htmlFor="price">Price (₹)</Label>
            <Input
              id="price"
              type="number"
              placeholder="e.g., 450"
              value={formData.price || ''}
              onChange={(e) => handleChange('price', parseFloat(e.target.value))}
              required
              min="0"
            />
          </div>

          <div>
            <Label htmlFor="category">Category</Label>
            <Select
              value={formData.category || 'fish'}
              onValueChange={(value) =>
                handleChange('category', value as Product['category'])
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fish">🐟 Fish</SelectItem>
                <SelectItem value="prawns">🦐 Prawns</SelectItem>
                <SelectItem value="crab">🦀 Crab</SelectItem>
                <SelectItem value="others">🦑 Others</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="freshness">Freshness</Label>
            <Select
              value={formData.freshness || 'fresh_today'}
              onValueChange={(value) =>
                handleChange('freshness', value as Product['freshness'])
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fresh_today">🌟 Fresh Today</SelectItem>
                <SelectItem value="caught_yesterday">⭐ Caught Yesterday</SelectItem>
                <SelectItem value="sold_out">❌ Sold Out</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Origin removed as requested */}

          <div>
            <Label htmlFor="stock">Stock Status</Label>
            <Select
              value={formData.inStock ? 'available' : 'not-available'}
              onValueChange={(value) =>
                handleChange('inStock', value === 'available')
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="available">✅ Available</SelectItem>
                <SelectItem value="not-available">❌ Not Available</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label htmlFor="image">Image URL</Label>
          <Input
            id="image"
            type="url"
            placeholder="https://example.com/image.jpg"
            value={formData.image || formData.image_url || ''}
            onChange={(e) => {
              handleChange('image', e.target.value);
              handleChange('image_url', e.target.value);
            }}
          />
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder="Product description..."
            value={formData.description || ''}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={3}
          />
        </div>

        {error && (
          <div className="p-3 bg-destructive/10 text-destructive rounded-md text-sm">
            {error}
          </div>
        )}

        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            {loading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {product ? 'Update' : 'Add'} Product
          </Button>
        </div>
      </form>
    </motion.div>
  );
};

export default ProductForm;

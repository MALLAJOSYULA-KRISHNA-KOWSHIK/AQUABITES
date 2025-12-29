import { motion } from 'framer-motion';
import { MessageCircle, Bell, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Product } from '@/data/products';
import { orderProduct, notifyMe } from '@/utils/whatsapp';

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard = ({ product, index }: ProductCardProps) => {
  const handleOrder = () => {
    window.open('https://insta.openinapp.co/gy8xn', '_blank');
  };

  const handleNotify = () => {
    notifyMe(product.name);
  };

  const getStockBadge = () => {
    const stockStatus = product.stock || (product.freshness === 'fresh_today' ? 'available' : 
                        product.freshness === 'caught_yesterday' ? 'limited' : 'not available');
    
    switch (stockStatus) {
      case 'available':
        return (
          <Badge className="bg-green-500 text-white border-0">
            🟢 Available
          </Badge>
        );
      case 'limited':
        return (
          <Badge className="bg-yellow-500 text-white border-0">
            ⚠️ Limited
          </Badge>
        );
      case 'last left':
        return (
          <Badge className="bg-orange-500 text-white border-0">
            ⚠️ Last Left
          </Badge>
        );
      case 'not available':
        return (
          <Badge variant="secondary" className="bg-red-500 text-white border-0">
            🔴 Not Available
          </Badge>
        );
      default:
        return (
          <Badge className="bg-green-500 text-white border-0">
            🟢 Available
          </Badge>
        );
    }
  };

  const resolveImageUrl = () => {
    const placeholder = 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=400&fit=crop&q=80';
    const primary = product.image_url || product.image;
    if (!primary) return placeholder;
    if (primary.startsWith('http')) return primary;
    // Backend is returning "/static/uploads/filename.jpg" -> prepend API host
    const normalized = primary.startsWith('/') ? primary : `/${primary}`;
    return `http://localhost:8090${normalized}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <div className={`bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 border border-border/50 hover:border-primary/30 ${(product.stock === 'not available' || (!product.stock && !(product.inStock ?? product.in_stock ?? true))) ? 'opacity-75' : ''}`}>
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-ocean-50">
          <img
            src={resolveImageUrl()}
            alt={product.name}
            className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${(product.stock === 'not available' || (!product.stock && !(product.inStock ?? product.in_stock ?? true))) ? 'grayscale' : ''}`}
            onError={(e) => {
              const target = e.currentTarget;
              console.error(`❌ Image FAILED for "${product.name}":`);
              console.error('  Attempted URL:', target.src);
              console.error('  image_url:', product.image_url);
              console.error('  image:', product.image);
              console.error('  Full product:', product);
              
              // Only fall back once
              if (!target.src.includes('unsplash') && !target.dataset.fallback) {
                console.warn('  → Falling back to placeholder');
                target.dataset.fallback = 'true';
                target.src = 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=400&fit=crop&q=80';
              }
            }}
            onLoad={(e) => {
              const target = e.currentTarget;
              if (!target.src.includes('unsplash')) {
                console.log(`✅ Backend image loaded: "${product.name}" from`, target.src);
              }
            }}
          />
          <div className="absolute top-3 left-3">
            {getStockBadge()}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="font-display text-xl font-semibold text-foreground mb-1">
            {product.name}
          </h3>
          
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-2xl font-bold text-accent">
              ₹{product.price}
            </span>
            <span className="text-sm text-muted-foreground">
              / {product.price_unit || product.unit || 'kg'}
            </span>
          </div>

          {product.origin && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
              <MapPin className="w-3 h-3" />
              {product.origin}
            </div>
          )}

          {(product.stock !== 'not available' && (product.stock || (product.inStock ?? product.in_stock ?? true))) ? (
            <Button 
              onClick={handleOrder}
              className="w-full bg-gradient-cta hover:opacity-90 text-accent-foreground font-semibold"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Order Now
            </Button>
          ) : (
            <Button 
              onClick={handleNotify}
              variant="outline"
              className="w-full border-border text-muted-foreground hover:bg-muted"
            >
              <Bell className="w-4 h-4 mr-2" />
              Notify Me
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;

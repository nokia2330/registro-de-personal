import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart } from 'lucide-react';
import { Product } from '@/contexts/CartContext';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
      <div className="relative overflow-hidden aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
          {product.category}
        </Badge>
      </div>
      
      <CardContent className="p-4 space-y-2">
        <h3 className="text-lg font-semibold text-foreground line-clamp-1">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <p className="text-2xl font-bold text-primary">
            ${product.price.toLocaleString('es-CO')}
          </p>
          <p className="text-sm text-muted-foreground">
            Stock: {product.stock}
          </p>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button
          variant="default"
          className="w-full"
          onClick={() => onAddToCart(product)}
          disabled={product.stock === 0}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          {product.stock > 0 ? 'Añadir al Carrito' : 'Agotado'}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;

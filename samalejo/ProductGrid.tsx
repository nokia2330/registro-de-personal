import { useState } from 'react';
import ProductCard from './ProductCard';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import product1 from '@/assets/product-1.jpg';
import product2 from '@/assets/product-2.jpg';
import product3 from '@/assets/product-3.jpg';
import product4 from '@/assets/product-4.jpg';
import product5 from '@/assets/product-5.jpg';
import product6 from '@/assets/product-6.jpg';

const ProductGrid = () => {
  const { addToCart } = useCart();
  const [filter, setFilter] = useState<string>('Todos');

  const products = [
    {
      id: '1',
      name: 'Camisa Urbana Beige',
      price: 45000,
      category: 'Hombre',
      image: product1,
      stock: 5,
    },
    {
      id: '2',
      name: 'Conjunto Denim Completo',
      price: 95000,
      category: 'Hombre',
      image: product2,
      stock: 3,
    },
    {
      id: '3',
      name: 'Vestido Elegante Bicolor',
      price: 65000,
      category: 'Mujer',
      image: product3,
      stock: 4,
    },
    {
      id: '4',
      name: 'Outfit Streetwear Casual',
      price: 85000,
      category: 'Hombre',
      image: product4,
      stock: 6,
    },
    {
      id: '5',
      name: 'Set Infantil Colorido',
      price: 55000,
      category: 'Niños',
      image: product5,
      stock: 8,
    },
    {
      id: '6',
      name: 'Look Business Casual',
      price: 75000,
      category: 'Hombre',
      image: product6,
      stock: 4,
    },
  ];

  const categories = ['Todos', 'Hombre', 'Mujer', 'Niños'];

  const filteredProducts =
    filter === 'Todos'
      ? products
      : products.filter((product) => product.category === filter);

  return (
    <section id="catalog" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Catálogo <span className="text-primary">Destacado</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Prendas seleccionadas de alta calidad. Cada pieza es única y está en excelente estado.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={filter === category ? 'default' : 'outline'}
              onClick={() => setFilter(category)}
              className="min-w-[100px]"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Ver Más Productos
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;

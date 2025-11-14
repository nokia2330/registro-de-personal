import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-image.jpg';

const Hero = () => {
  return (
    <section id="home" className="relative bg-gradient-to-br from-background to-muted py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Image Left */}
          <div className="order-2 md:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="SamAlejo Doble Tendencia - Tienda de Moda Circular"
                className="w-full h-[400px] md:h-[600px] object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>

          {/* Content Right */}
          <div className="order-1 md:order-2 space-y-6">
            <div className="inline-block">
              <span className="bg-primary text-primary-foreground text-sm font-semibold px-4 py-2 rounded-full">
                🌿 Moda Circular
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Moda Sostenible{' '}
              <span className="text-primary">
                Con Estilo
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Descubre prendas únicas de segunda mano en excelente estado. 
              Outfits completos desde <span className="text-primary font-bold">$100.000</span>. 
              Reduce tu impacto ambiental sin sacrificar el estilo.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button variant="hero" size="lg" asChild>
                <a href="#catalog">Comprar Ahora</a>
              </Button>
              <Button variant="outline-hero" size="lg" asChild>
                <a href="#ofertas">Ver Ofertas</a>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
              <div>
                <p className="text-2xl md:text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Prendas</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground">Calidad</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold text-primary">Eco</p>
                <p className="text-sm text-muted-foreground">Friendly</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

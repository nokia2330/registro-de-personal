import { Leaf, DollarSign, ShieldCheck } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: Leaf,
      title: 'Moda Circular',
      description: 'Reducimos el impacto ambiental reutilizando prendas en excelente estado',
    },
    {
      icon: DollarSign,
      title: 'Precios Accesibles',
      description: 'Outfits completos desde $100.000. Moda de calidad al alcance de todos',
    },
    {
      icon: ShieldCheck,
      title: 'Calidad Garantizada',
      description: 'Seleccionamos cada prenda cuidadosamente para asegurar la mejor calidad',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl bg-card shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-8 h-8 md:w-10 md:h-10 text-primary" strokeWidth={2} />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;

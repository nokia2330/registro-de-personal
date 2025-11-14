import { CheckCircle } from 'lucide-react';
import whyChooseUsImage from '@/assets/why-choose-us.jpg';

const WhyChooseUs = () => {
  const reasons = [
    'Prendas seleccionadas con los más altos estándares de calidad',
    'Contribuyes a reducir el impacto ambiental de la industria textil',
    'Precios justos y accesibles para todos',
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Image Left */}
          <div className="order-2 md:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img
                src={whyChooseUsImage}
                alt="¿Por qué elegirnos?"
                className="w-full h-[400px] md:h-[500px] object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Content Right */}
          <div className="order-1 md:order-2 space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                ¿Por Qué{' '}
                <span className="text-primary">Elegirnos?</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                En SamAlejo Doble Tendencia, nos comprometemos con la moda sostenible 
                sin comprometer el estilo ni la calidad.
              </p>
            </div>

            <div className="space-y-4">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-3 items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                    <CheckCircle className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-foreground leading-relaxed">{reason}</p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-lg">
                <p className="text-foreground font-medium">
                  "Cada compra que haces con nosotros es un voto por un futuro más sostenible 
                  y un planeta más saludable."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

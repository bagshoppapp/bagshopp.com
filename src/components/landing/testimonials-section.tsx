import { Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const testimonials = [
  'Por fin entendí cómo promocionar mi negocio sin gastar dinero. Bagshopp me ordenó todo.',
  'Mi marca ahora se ve profesional y mis clientes lo notaron de inmediato.',
  'El QR en mi tienda hizo que más personas me escribieran por WhatsApp.',
];

export function TestimonialsSection() {
  return (
    <section id="testimonios" className="py-16 sm:py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Lo que dicen nuestros clientes
          </h2>
        </div>
        <div className="mx-auto mt-16 grid max-w-lg grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-card transition-shadow duration-300 hover:shadow-xl"
            >
              <CardContent className="p-6">
                <div className="flex items-start">
                  <Quote className="h-8 w-8 flex-shrink-0 text-primary/50" />
                  <p className="ml-4 italic text-foreground/90">{testimonial}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

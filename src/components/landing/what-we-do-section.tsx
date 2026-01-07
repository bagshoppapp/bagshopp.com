import { CheckCircle2 } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const servicesList = [
  'Asesoría personalizada',
  'Diseño de marca',
  'Posters con QR',
  'Manejo de redes',
  'Herramientas digitales simples',
  'Acompañamiento paso a paso',
];

export function WhatWeDoSection() {
  return (
    <section id="que-hacemos" className="py-16 sm:py-24 bg-muted/50">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Qué hacemos
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            En Bagshopp ayudamos a comercios locales y emprendedores a ser
            visibles, profesionales y competitivos, sin estrés y sin
            tecnicismos. Trabajamos contigo para que tu negocio se vea bien, se
            entienda mejor y llegue a más personas.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-4xl">
          <Card className="bg-background shadow-lg">
            <CardContent className="p-8">
              <ul className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                {servicesList.map((service, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-foreground/90">{service}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

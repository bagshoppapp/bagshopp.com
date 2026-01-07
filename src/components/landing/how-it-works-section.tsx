import { MessagesSquare, ClipboardList, HeartHandshake } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Step {
  icon: LucideIcon;
  name: string;
  description: string;
}

const steps: Step[] = [
  {
    icon: MessagesSquare,
    name: '1. Hablamos',
    description: 'Nos cuentas tu negocio, tus dudas y tus objetivos.',
  },
  {
    icon: ClipboardList,
    name: '2. Diseñamos tu plan',
    description:
      'Creamos soluciones claras, modernas y aplicables desde el primer día.',
  },
  {
    icon: HeartHandshake,
    name: '3. Te acompañamos',
    description: 'No te dejamos solo. Te guiamos paso a paso.',
  },
];

export function HowItWorksSection() {
  return (
    <section id="proceso" className="py-16 sm:py-24 bg-muted/50">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Cómo trabajamos
          </h2>
        </div>
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden items-center md:flex"
          >
            <div className="w-full border-t border-dashed border-gray-400"></div>
          </div>
          <div className="relative grid grid-cols-1 gap-12 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.name}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-primary bg-background shadow-md">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-6 text-xl font-bold font-headline">
                  {step.name}
                </h3>
                <p className="mt-2 text-foreground/80">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

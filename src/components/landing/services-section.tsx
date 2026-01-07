import {
  Lightbulb,
  Palette,
  QrCode,
  Users,
  MousePointerSquareDashed,
  Sparkles,
  Check,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  includes: string[];
  why: string;
  tip: string;
}

const services: Service[] = [
  {
    icon: Lightbulb,
    title: 'Asesoría para emprendedores y comercios locales',
    description:
      'Te ayudamos a ordenar, mejorar y hacer crecer tu negocio con claridad.',
    includes: [
      'Diagnóstico de tu presencia actual',
      'Recomendaciones prácticas',
      'Plan de acción de 7 días',
      'Acompañamiento por WhatsApp o videollamada',
    ],
    why: 'Porque no necesitas más información: necesitas claridad, orden y pasos concretos.',
    tip: 'Empieza por lo mínimo profesional: Google Maps + WhatsApp Business + una sola red social bien cuidada.',
  },
  {
    icon: Palette,
    title: 'Diseño de marca',
    description:
      'Creamos una identidad visual simple, moderna y accesible que represente tu negocio.',
    includes: [
      'Logo profesional',
      'Paleta de colores',
      'Tipografías',
      'Mini–manual de uso',
      'Adaptaciones para redes y WhatsApp',
    ],
    why: 'Una marca clara transmite confianza desde el primer segundo.',
    tip: 'Tu marca debe ser reconocible incluso en una pantalla pequeña.',
  },
  {
    icon: QrCode,
    title: 'Posters con QR',
    description:
      'Convierte cualquier espacio físico en un punto de contacto digital.',
    includes: [
      'Poster profesional',
      'QR personalizado',
      'Enlace a catálogo, WhatsApp o redes',
      'Versiones para imprimir y compartir',
    ],
    why: 'El cliente local confía en lo humano, pero valida en lo digital. Un QR bien usado multiplica tus oportunidades.',
    tip: 'Coloca tu QR donde la gente ya mira: mostrador, puerta, caja, bolsas.',
  },
  {
    icon: Users,
    title: 'Asesoría online + manejo de redes',
    description:
      'Te ayudamos a comunicarte mejor, publicar con intención y atraer clientes.',
    includes: [
      'Estrategia simple de contenido',
      'Calendario mensual',
      'Plantillas listas para usar',
      'Publicaciones claras y humanas',
      'Optimización de perfiles',
    ],
    why: 'No necesitas publicar todos los días. Necesitas publicar bien y con coherencia.',
    tip: 'Una foto real + una frase humana vende más que un diseño complicado.',
  },
  {
    icon: MousePointerSquareDashed,
    title: 'Herramientas digitales para tu negocio',
    description: 'Te enseñamos a usar lo esencial sin abrumarte.',
    includes: [
      'Google Maps',
      'WhatsApp Business',
      'Catálogos digitales',
      'Formularios simples',
      'Automatizaciones básicas',
    ],
    why: 'La tecnología debe ayudarte a ahorrar tiempo y ganar clientes, no complicarte.',
    tip: 'Automatiza lo repetitivo. Personaliza lo importante.',
  },
];

const ServiceCard = ({ service }: { service: Service }) => {
  const Icon = service.icon;
  return (
    <Card className="flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 bg-card">
      <CardHeader className="pb-4">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="font-headline text-xl font-bold">{service.title}</h3>
        <p className="pt-1 text-muted-foreground">{service.description}</p>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between pt-0">
        <div>
          <p className="mb-2 font-semibold text-sm">Incluye:</p>
          <ul className="space-y-2 mb-6">
            {service.includes.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <span className="text-sm text-foreground/80">{item}</span>
              </li>
            ))}
          </ul>
          <blockquote className="mb-6 border-l-4 border-primary pl-4 italic text-foreground/90">
            {service.why}
          </blockquote>
        </div>
        <div className="mt-auto rounded-md bg-primary/10 p-4">
          <div className="flex items-start gap-3">
            <Sparkles className="h-5 w-5 flex-shrink-0 text-primary" />
            <div>
              <p className="font-semibold text-sm text-primary">
                Consejo moderno:
              </p>
              <p className="text-sm text-foreground/80">{service.tip}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export function ServicesSection() {
  return (
    <section id="servicios" className="py-16 sm:py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
            Servicios Principales
          </h2>
        </div>

        <div className="mx-auto mt-16 grid max-w-none grid-cols-1 gap-8 sm:grid-cols-2 lg:max-w-none lg:grid-cols-3">
          {services.slice(0, 3).map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
        <div className="mx-auto mt-8 grid max-w-none grid-cols-1 gap-8 sm:grid-cols-2 lg:max-w-4xl lg:mx-auto">
           {services.slice(3).map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

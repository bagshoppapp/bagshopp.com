import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden py-20 md:py-32"
    >
      <div className="container relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex justify-center mb-8">
            <div
              className="animate-fade-in-up rounded-full overflow-hidden border-4 border-primary/20 shadow-lg"
              style={{ animationDelay: '0.1s' }}
            >
              <Image
                src="/imagen01.jpeg"
                alt="Emprendedor local"
                width={128}
                height={128}
                className="h-32 w-32 object-cover"
                priority
              />
            </div>
          </div>
          <div
            className="animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Haz crecer tu comercio con herramientas modernas y asesoría real
            </h1>
          </div>
          <div
            className="animate-fade-in-up"
            style={{ animationDelay: '0.3s' }}
          >
            <p className="mt-6 text-lg leading-8 text-muted-foreground md:text-xl">
              Acompañamos a emprendedores y negocios locales a mejorar su
              presencia, atraer clientes y vender más con soluciones prácticas,
              accesibles y sin complicaciones.
            </p>
          </div>
          <div
            className="mt-10 flex items-center justify-center gap-x-6 animate-fade-in-up"
            style={{ animationDelay: '0.4s' }}
          >
            <Button asChild size="lg">
              <Link href="https://forms.gle/EcDHDLnkpWgP3QrdA" target="_blank">Diagnóstico inicial de visibilidad</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

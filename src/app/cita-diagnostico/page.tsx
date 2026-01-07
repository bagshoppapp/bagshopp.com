import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';

export default function CitaDiagnosticoPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <section className="py-20 md:py-32">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Agenda tu Cita de Diagnóstico
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Aquí irá el texto que me proporcionarás. Este espacio es para explicar al usuario el siguiente paso antes de agendar la cita.
              </p>
              <div className="mt-10">
                <Button asChild size="lg">
                  <Link href="https://forms.gle/EcDHDLnkpWgP3QrdA" target="_blank">Agendar cita</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

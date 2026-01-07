import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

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
                El primer paso es completar un breve formulario para que podamos
                conocer mejor tu negocio.
              </p>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 max-w-4xl mx-auto">
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">
                    ¿Qué pasa en la cita de diagnóstico?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    En esta cita revisamos tu negocio tal como está hoy.
                    Analizamos tu presencia actual, detectamos los principales
                    bloqueos y te damos claridad sobre los siguientes pasos
                    posibles. No es una clase ni una venta forzada, es una
                    conversación práctica para entender tu situación y ver si
                    tiene sentido avanzar juntos.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-card">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">
                    Condiciones del formulario
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    La cita de diagnóstico es gratuita y tiene una duración
                    aproximada de 30 minutos. Está pensada para emprendedores y
                    comercios que ya han trabajado su base y buscan mejorar su
                    visibilidad. Tras revisar tus respuestas, te confirmaremos
                    por correo si la cita encaja contigo y te enviaremos
                    opciones de fecha y hora. Completar el formulario no
                    garantiza la cita, pero nos ayuda a preparar mejor la
                    conversación.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-16 text-center">
              <Button asChild size="lg">
                <Link
                  href="https://forms.gle/EcDHDLnkpWgP3QrdA"
                  target="_blank"
                >
                  Agendar cita
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

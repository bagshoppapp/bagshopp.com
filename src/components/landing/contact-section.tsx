import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ContactForm } from './contact-form';

export function ContactSection() {
  return (
    <section id="contacto" className="py-16 sm:py-24 bg-muted/50">
      <div className="container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">
              ¿Listo para llevar tu negocio al siguiente nivel?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Plantillas, asesoría y herramientas modernas para crecer sin
              complicarte.
            </p>
          </div>
          <Card className="w-full max-w-lg mx-auto shadow-lg bg-background">
            <CardHeader>
              <p className="text-sm text-muted-foreground">
                Déjanos tu mensaje y te contactaremos.
              </p>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

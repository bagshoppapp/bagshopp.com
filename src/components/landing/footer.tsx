import Link from 'next/link';
import { Logo } from '@/components/logo';

const footerLinks = [
  { name: 'Servicios', href: '#servicios' },
  { name: 'Contacto', href: '#contacto' },
  { name: 'WhatsApp', href: '#' },
  { name: 'Redes', href: '#' },
];

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex flex-col items-center gap-4 sm:items-start">
            <Logo />
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Bagshopp. Todos los derechos
              reservados.
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 sm:items-end">
            <div className="flex space-x-6">
              {footerLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <Link
              href="#"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              Términos y privacidad
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

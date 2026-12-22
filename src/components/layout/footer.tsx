import { Link } from "react-router-dom";
import { SITE_NAME } from "@/lib/site";

const PROVINCES = [
  { name: "San José", href: "/san-jose" },
  { name: "Alajuela", href: "/alajuela" },
  { name: "Cartago", href: "/cartago" },
  { name: "Heredia", href: "/heredia" },
  { name: "Guanacaste", href: "/guanacaste" },
  { name: "Puntarenas", href: "/puntarenas" },
  { name: "Limón", href: "/limon" },
];

const PLATFORM_LINKS = [
  { label: "Cómo funciona", href: "/como-funciona" },
  { label: "Metodología", href: "/metodologia" },
  { label: "Cobertura nacional", href: "/cobertura" },
  { label: "Supermercados monitoreados", href: "/supermercados" },
  { label: "Fuentes públicas", href: "/fuentes" },
];

const EXPLORE_LINKS = [
  { label: "Catálogo de productos", href: "/productos" },
  { label: "Canasta Básica", href: "/canasta-basica" },
  { label: "Lo que más subió", href: "/subidas" },
  { label: "Lo que más bajó", href: "/bajadas" },
  { label: "Directorio de comercios", href: "/comercios" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/img/brand/logo.webp"
                alt="Logo CuántoSubió.cr"
                className="h-11 w-11 object-contain drop-shadow-xs"
                width="44"
                height="44"
              />
              <span className="text-xl font-black tracking-tight text-slate-950">
                ¿Cuánto<span className="text-emerald-600">Subió</span>
                <span className="text-emerald-700">.cr</span>
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-500">
              Plataforma costarricense de consulta, comparación e historial de precios de supermercados en colones (CRC). Ayudamos a las familias a tomar decisiones informadas sobre dónde comprar más barato.
            </p>
            <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
              Aviso: Los precios y la disponibilidad corresponden a la última captura y pueden variar por sucursal o cambiar en cualquier momento.
            </p>
          </div>

          {/* Provincias */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Provincias
            </p>
            <ul className="mt-3 space-y-2">
              {PROVINCES.map((p) => (
                <li key={p.href}>
                  <Link
                    to={p.href}
                    className="text-xs font-medium text-slate-600 transition-colors hover:text-emerald-600"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explorar */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Explorar
            </p>
            <ul className="mt-3 space-y-2">
              {EXPLORE_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="text-xs font-medium text-slate-600 transition-colors hover:text-emerald-600"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Información */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Plataforma
            </p>
            <ul className="mt-3 space-y-2">
              {PLATFORM_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href}
                    className="text-xs font-medium text-slate-600 transition-colors hover:text-emerald-600"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-8 sm:flex-row">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} {SITE_NAME} · Precios en colones (CRC) · Costa Rica
          </p>
          <ul className="flex flex-wrap items-center gap-5 text-xs text-slate-500">
            <li>
              <Link to="/privacidad" className="hover:text-emerald-600">
                Privacidad
              </Link>
            </li>
            <li>
              <Link to="/terminos" className="hover:text-emerald-600">
                Términos
              </Link>
            </li>
            <li>
              <Link to="/aviso-de-datos" className="hover:text-emerald-600">
                Aviso de datos
              </Link>
            </li>
            <li>
              <Link to="/contacto" className="hover:text-emerald-600">
                Contacto
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default function Footer() {
  return (
    <footer className="bg-rose-100 text-gray-700 py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo / Nombre */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold text-gray-800">
            Gala & Lara Consultoras
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            © {new Date().getFullYear()} Todos los derechos reservados.
          </p>
        </div>

        {/* Links rápidos */}
        <div className="flex gap-6 text-sm">
          <a
            href="#sobre-nosotras"
            className="hover:text-rose-600 transition-colors"
          >
            Sobre Nosotras
          </a>
          <a
            href="#servicios"
            className="hover:text-rose-600 transition-colors"
          >
            Servicios
          </a>
          <a
            href="#cursos"
            className="hover:text-rose-600 transition-colors"
          >
            Cursos
          </a>
          <a
            href="#contacto"
            className="hover:text-rose-600 transition-colors"
          >
            Contacto
          </a>
        </div>

        {/* Redes sociales */}
        <div className="flex gap-4">
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-rose-600 transition-colors"
          >
            <i className="fa-brands fa-instagram text-xl"></i>
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-rose-600 transition-colors"
          >
            <i className="fa-brands fa-linkedin text-xl"></i>
          </a>
        </div>
      </div>
    </footer>
  );
}

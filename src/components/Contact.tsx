export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-rose-50 to-white relative"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Título */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            ¡Hablemos!
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Si querés más información sobre nuestros cursos o servicios,
            escribinos y te responderemos a la brevedad.
          </p>
        </div>

        {/* Contenedor principal */}
        <div
          className="grid md:grid-cols-2 gap-12 items-center"
          data-aos="fade-up"
          data-aos-delay="150"
        >
          {/* Columna izquierda */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-800">
              ¿Tenés dudas o querés agendar una consulta?
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Nos encanta acompañar procesos de crecimiento personal y
              profesional. Completá el formulario o escribinos directamente por
              WhatsApp para coordinar una llamada o sesión.
            </p>

            <a
              href="https://wa.me/5493510000000?text=¡Hola! Me gustaría recibir más información sobre los cursos y servicios."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-rose-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-rose-600 transition-all"
            >
              💬 Escribir por WhatsApp
            </a>
          </div>

          {/* Formulario */}
          <form
            className="bg-white rounded-2xl shadow-xl p-8 space-y-5"
            data-aos="zoom-in"
          >
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Nombre
              </label>
              <input
                type="text"
                placeholder="Tu nombre"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="tu@email.com"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Mensaje
              </label>
              <textarea
                placeholder="Contanos en qué podemos ayudarte..."
                rows={4}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-400 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-rose-500 text-white py-3 rounded-lg font-medium hover:bg-rose-600 transition-all"
            >
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

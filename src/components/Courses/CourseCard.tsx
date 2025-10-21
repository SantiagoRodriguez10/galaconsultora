import React, { useState } from "react";
import CourseModal from "./CourseModal";

const coursesData = {
  empresa: [
    {
      id: 1,
      title: "Liderazgo Consciente",
      description:
        "Desarrollá un estilo de liderazgo auténtico, empático y orientado a resultados. Aprendé a inspirar, guiar y potenciar equipos desde la confianza y la coherencia.",
      image:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/qz0aGYrrlhU",
    },
    {
      id: 2,
      title: "Comunicación Efectiva y Escucha Activa",
      description:
        "Mejorá la calidad de tus vínculos laborales aprendiendo a comunicarte con claridad, empatía y asertividad. Ideal para equipos, mandos medios y líderes que buscan fortalecer su influencia positiva.",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/g7T9H5GkPqM",
    },
    {
      id: 3,
      title: "Gestión Emocional y Bienestar Organizacional",
      description:
        "Incorporá herramientas para regular emociones, prevenir el estrés y promover entornos de trabajo saludables. Un programa que une inteligencia emocional y productividad consciente.",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/g7T9H5GkPqM",
    },
  ],
  personas: [
    {
      id: 4,
      title: "Curso de Comunicación Efectiva",
      description:
        "Aprendé a expresarte con claridad, empatía y confianza en cualquier contexto.",
      image:
        "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=80",
      videoUrl: "https://www.youtube.com/embed/qz0aGYrrlhU",
    },
    {
      id: 5,
      title: "Oratoria para Mujeres",
      description:
        "Potenciá tu voz y presencia escénica para hablar en público con seguridad y autenticidad.",
      image:
        "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80",
      images: [
        "https://images.unsplash.com/photo-1584697964199-83e6d6b35a57?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1620217491900-8a04d6e4d7f3?auto=format&fit=crop&w=800&q=80",
      ],
    },
    {
      id: 6,
      title: "Oratoria para Mujeres",
      description:
        "Potenciá tu voz y presencia escénica para hablar en público con seguridad y autenticidad.",
      image:
        "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80",
      images: [
        "https://images.unsplash.com/photo-1584697964199-83e6d6b35a57?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1620217491900-8a04d6e4d7f3?auto=format&fit=crop&w=800&q=80",
      ],
    },
  ],
};

export default function Courses() {
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"empresa" | "personas">("empresa");

  // 📘 Texto explicativo para cada pestaña
  const tabDescription = {
    empresa:
      "Nos ocupamos de que tu empresa sea el mejor lugar para trabajar, generando sentido de pertenencia, motivación y productividad asociados a la Felicidad y el Bienestar organizacional.",
    personas:
      "Cursos enfocados en el crecimiento personal y profesional, para mejorar tus habilidades comunicativas y tu confianza.",
  };

  return (
    <section
      id="courses"
      className="py-24 bg-gradient-to-b from-white to-rose-50"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Nuestros Cursos
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Descubrí programas diseñados para impulsar tu desarrollo personal y
            profesional.
          </p>
        </div>

        {/* Pestañas */}
        <div className="flex justify-center mb-8" data-aos="fade-up">
          <button
            onClick={() => setActiveTab("empresa")}
            className={`px-6 py-2 rounded-l-lg font-medium transition-all duration-300 ${
              activeTab === "empresa"
                ? "bg-rose-500 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-rose-100"
            }`}
          >
            Empresas
          </button>
          <button
            onClick={() => setActiveTab("personas")}
            className={`px-6 py-2 rounded-r-lg font-medium transition-all duration-300 ${
              activeTab === "personas"
                ? "bg-rose-500 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-rose-100"
            }`}
          >
            Personas
          </button>
        </div>

        {/* Descripción dinámica */}
        <p
          className="text-center text-gray-700 max-w-2xl mx-auto mb-12 text-base md:text-lg leading-relaxed"
          data-aos="fade-up"
        >
          {tabDescription[activeTab]}
        </p>

        {/* Cursos */}
        <div className="grid md:grid-cols-3 gap-10">
          {coursesData[activeTab].map((course, index) => (
            <div
              key={course.id}
              data-aos="zoom-in"
              data-aos-delay={index * 150}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-56 object-cover"
              />
              <div className="p-6 flex flex-col justify-between h-60">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{course.description}</p>
                </div>
                <button
                  onClick={() => setSelectedCourse(course)}
                  className="mt-4 inline-block text-center bg-rose-500 text-white py-2 px-5 rounded-lg font-medium hover:bg-rose-600 transition-all"
                >
                  Ver Demo
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedCourse && (
        <CourseModal
          isOpen={!!selectedCourse}
          onClose={() => setSelectedCourse(null)}
          title={selectedCourse.title}
          description={selectedCourse.description}
          videoUrl={selectedCourse.videoUrl}
          images={selectedCourse.images}
        />
      )}
    </section>
  );
}

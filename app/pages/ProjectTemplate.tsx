"use client";

import React from "react";
import ToolCard from "../components/ui/ToolCard";
import ImageModal from "../components/ui/ImageModal";
import Spline from '@splinetool/react-spline';


const ProjectTemplate: React.FC = () => {
    const [selectedImage, setSelectedImage] = React.useState<{ src: string; alt: string } | null>(null);
    const [showMoreTools, setShowMoreTools] = React.useState(false);

    const handleImageClick = (img: { src: string; alt: string }) => {
        setSelectedImage(img);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
            <div className="mx-auto max-w-6xl px-6 py-10 space-y-16">

                <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-10">

                    {/* 🟩 Texto a la izquierda */}
                    <div className="space-y-3 max-w-2xl md:w-1/2">
                        <p className="text-xs font-semibold tracking-[0.3em] text-cyan-300 uppercase">
                            Curso de Inteligencia Artificial · UniPutumayo
                        </p>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                            Herramientas de Inteligencia Artificial
                        </h1>
                        <p className="text-sm md:text-base text-slate-300">
                            Integración práctica de herramientas de IA para texto, código, imágenes y análisis.
                        </p>
                    </div>

                    {/* 🟦 Robot a la derecha */}
                    <div className="w-full md:w-1/2 h-[350px] md:h-[450px] rounded-2xl overflow-hidden">
                        <Spline scene="https://prod.spline.design/HByEJEieZCWwNKDJ/scene.splinecode" />
                    </div>

                </header>
                {/* Introducción */}
                <section className="bg-slate-900/70 border border-slate-700 rounded-2xl p-6 md:p-8 shadow-lg shadow-black/40">
                    <h2 className="text-2xl font-semibold mb-4">Introducción</h2>

                    <p className="leading-relaxed text-slate-200 mb-3">
                        En este curso exploramos diversas herramientas de Inteligencia Artificial orientadas a la creación de contenido multimedia, generación de código, análisis de información, presentaciones, imágenes y videos. El propósito fue que cada estudiante tuviera un acercamiento práctico y directo al uso de la IA en diferentes áreas.
                    </p>

                    <p className="leading-relaxed text-slate-300">
                        Esta página reúne los resultados del proceso formativo desarrollado en la
                        <a
                            href="https://sigedin.itp.edu.co/sigedin/menu_principal/menu_principal.php"
                            target="_blank"
                            className="text-cyan-300 hover:text-cyan-200 ml-1"
                        >
                            UniPutumayo
                        </a>. Cada herramienta está organizada con su nombre, una breve descripción, su logo y una imagen de la interfaz inicial al ingresar, junto con el enlace correspondiente para que cualquier persona pueda explorarlas de manera autónoma.
                    </p>
                </section>

                {/* Lista de herramientas */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-semibold">Herramientas exploradas</h2>

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        <ToolCard
                            title="ChatGPT"
                            logo="/logos/logo_chatgpt.png"
                            description="ChatGPT es un chatbot de inteligencia artificial (IA) desarrollado por OpenAI que utiliza el procesamiento del lenguaje natural para entender y generar texto similar al humano. Sirve para una gran variedad de tareas, incluyendo responder preguntas, generar contenido creativo, redactar correos electrónicos, escribir y corregir código, ayudar con la investigación, y muchas otras funciones de asistencia personal y profesional."
                            image="/chatgpt.png"
                            link="https://chat.openai.com"
                            onImageClick={handleImageClick}
                        />

                        <ToolCard
                            title="Gemini"
                            logo="/logos/logo_gemini.png"
                            description="Gemini es el modelo de Inteligencia Artificial (IA) más avanzado de Google. Es multimodal: fue diseñado para entender y trabajar con varios tipos de datos a la vez (texto, código, imágenes, audio y video). Puede generar contenido creativo, resumir información, escribir código y responder preguntas complejas. Además, funciona como un asistente personal que se integra con aplicaciones de Google como Gmail, Drive y YouTube para ayudarte con tareas cotidianas."
                            image="/Gemini.png"
                            link="https://gemini.google.com/"
                            onImageClick={handleImageClick}
                        />
                        <ToolCard
                            title="Kimi"
                            logo="/logos/logo_kimi.png"
                            description="Kimi K2 es un modelo de lenguaje de inteligencia artificial (IA) de código abierto desarrollado por Moonshot AI, que sirve para realizar tareas complejas de razonamiento, codificación, análisis de datos y más. Es un modelo de mezcla de expertos (MoE) con 32 mil millones de parámetros activados de un total de un billón, lo que le permite ser muy eficiente y potente. Sus aplicaciones incluyen la resolución de problemas técnicos, la generación de código, la comprensión de textos largos y la automatización de procesos complejos."
                            image="/kimi.png"
                            link="https://www.kimi.com/"
                            onImageClick={handleImageClick}
                        />
                        <ToolCard
                            title="Nano Banana"
                            logo="/logos/logo_nanobanana.png"
                            description="Nano Banana es una herramienta de inteligencia artificial de Google que sirve para crear y editar imágenes. Funciona interpretando comandos escritos para modificar fotos, añadir elementos o generar imágenes nuevas, y ahora está integrada en la plataforma de IA de Google, Gemini. Nano Banana destaca por su capacidad para mantener la coherencia en las imágenes y por permitir que usuarios sin conocimientos de diseño editen o creen contenido visual de forma sencilla."
                            image="/nanobanana.png"
                            link="https://imgeditor.co/generator"
                            onImageClick={handleImageClick}
                        />
                        <ToolCard
                            title="NotebookLM"
                            logo="/logos/logo_notebooklm.png"
                            description="NotebookLM es una herramienta de inteligencia artificial de Google que sirve para investigar, organizar y analizar información a partir de las fuentes que el usuario proporciona. Permite subir documentos como PDF, hojas de cálculo y archivos de Drive, además de enlaces a sitios web y videos de YouTube para hacer preguntas, obtener resúmenes, crear mapas mentales, guías de estudio y más. Su principal diferencia es que se basa únicamente en el contenido que tú le das, lo que reduce la posibilidad de que genere información incorrecta."
                            image="/Notebook.png"
                            link="https://notebooklm.google/"
                            onImageClick={handleImageClick}
                        />
                        <ToolCard
                            title="ChatZ"
                            logo="/logos/logo_z-ai.png"
                            description="Chat Z es un chatbot que destaca por su capacidad para crear presentaciones, sitios web, código y realizar investigaciones rápidamente. Es una herramienta de inteligencia artificial gratuita y de código abierto que ofrece versiones para el público en general y acceso a través de una API."
                            image="/Chatz.png"
                            link="https://chat.z.ai/"
                            onImageClick={handleImageClick}
                        />
                    </div>
                    <div
                        className={`col-span-full grid gap-6 md:grid-cols-2 xl:grid-cols-3 overflow-hidden transition-all duration-300 ease-in-out ${showMoreTools ? "max-h-[5000px] opacity-100 mt-6" : "max-h-0 opacity-0"
                            }`}
                    >
                        <ToolCard
                            title="Canva"
                            logo="/logos/logo_canva.png"
                            description="Canva AI es un asistente de inteligencia artificial que utiliza herramientas generativas para ayudarte a crear contenido de diseño, como textos, imágenes y presentaciones, a partir de descripciones en lenguaje natural. Sirve para agilizar el proceso creativo, permitiendo generar borradores de diseños completos en segundos, redactar textos y crear imágenes a partir de descripciones, haciendo que el diseño sea más accesible para personas sin experiencia previa."
                            image="/Canva.png"
                            link="https://www.canva.com/es_es/"
                            onImageClick={handleImageClick}

                        />
                        <ToolCard
                            title="Gamma"
                            logo="/logos/logo_gamma.png"
                            description="Gamma AI es una herramienta de inteligencia artificial que facilita la creación de presentaciones, documentos y páginas web de forma rápida y con un diseño profesional. Su principal utilidad es que automatiza la generación de contenido visual y estructural a partir de un tema o esquema, permitiendo a los usuarios enfocarse en la creación de ideas en lugar del diseño y la maquetación."
                            image="/Gamma.png"
                            link="https://gamma.app/"
                            onImageClick={handleImageClick}

                        />
                        <ToolCard
                            title="Sora"
                            logo="/logos/logo_sora.svg"
                            description="Sora es una inteligencia artificial (IA) desarrollada por OpenAI que crea videos realistas a partir de descripciones de texto. Es capaz de generar escenas de video con movimiento, sonido y detalles cinematográficos, y también puede extender videos existentes. Esta tecnología es considerada una revolución en la creación de contenido de video, ya que permite crear una amplia variedad de escenas, desde paisajes futuristas hasta animaciones."
                            image="/Sora.png"
                            link="https://sora.chatgpt.com/"
                            onImageClick={handleImageClick}

                        />
                        <ToolCard
                            title="Stable Diffusion"
                            logo="/logos/logo_StableDiffusion.svg"
                            description="Stable Diffusion es una herramienta de inteligencia artificial que facilita la creación de presentaciones, documentos y páginas web de forma rápida y con un diseño profesional. Su principal utilidad es que automatiza la generación de contenido visual y estructural a partir de un tema o esquema, permitiendo a los usuarios enfocarse en la creación de ideas en lugar del diseño y la maquetación."
                            image="/StableDiffusion.png"
                            link="https://stabledifffusion.com/"
                            onImageClick={handleImageClick}

                        />
                        <ToolCard
                            title="Power BI"
                            logo="/logos/logo_powerbi.png"
                            description="Power BI es una plataforma de análisis empresarial de Microsoft que sirve para conectar, transformar, visualizar y compartir datos, ayudando a las organizaciones a tomar decisiones informadas. Se utiliza para crear informes interactivos y paneles que ofrecen información sobre métricas clave, tendencias y oportunidades de negocio."
                            image="/PowerBI.png"
                            link="https://learn.microsoft.com/es-es/power-bi/fundamentals/power-bi-overview"
                            onImageClick={handleImageClick}

                        />
                    </div>

                    {/* Botón Ver más / Ver menos al final */}
                    <div className="mt-6 flex justify-center col-span-full">
                        <button
                            type="button"
                            onClick={() => setShowMoreTools((prev) => !prev)}
                            className="inline-flex items-center justify-center rounded-full border border-cyan-400/70 bg-cyan-500/20 px-5 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-400/30 transition-colors"
                        >
                            {showMoreTools ? "Ver menos herramientas" : "Ver más herramientas"}
                        </button>
                    </div>

                </section>
                {/* Conclusión */}
                <section className="bg-slate-900/70 border border-slate-700 rounded-2xl p-6 md:p-8 mb-4">
                    <h2 className="text-2xl font-semibold mb-3">Conclusión</h2>
                    <p className="leading-relaxed text-slate-200 mb-3">
                        Este proyecto evidencia cómo diversas herramientas de Inteligencia Artificial pueden complementar el aprendizaje y
                        ampliar las posibilidades de creación en múltiples áreas: redacción, diseño, programación, análisis y presentación de información.
                        Al reunir en un solo espacio sus descripciones, logos e interfaces iniciales, se facilita que cualquier persona identifique para qué sirve cada herramienta y
                        cómo podría incorporarla en su trabajo o estudio.
                    </p>
                    <p className="leading-relaxed text-slate-300">
                        La integración de estas tecnologías resalta el papel creciente de la IA en la educación,
                        la creatividad y el desarrollo profesional. El propósito final es motivar a más estudiantes y docentes a explorar estas herramientas,
                        comprender su potencial y adaptarlas de manera responsable y contextualizada a las necesidades de la UniPutumayo y de la región.
                    </p>
                </section>

                <footer className="pb-8 text-center text-xs text-slate-500">
                    Desarrollado por Nicolas Mueses. Estudiante de Ingeniería de Sistemas, Sexto Semestre.
                </footer>
            </div>

            <ImageModal selected={selectedImage} onClose={() => setSelectedImage(null)} />
        </div>
    );
};

export default ProjectTemplate;

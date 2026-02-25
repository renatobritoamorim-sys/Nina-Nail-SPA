import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  MapPin, 
  Calendar, 
  MessageCircle, 
  Instagram, 
  Star, 
  ChevronDown, 
  ChevronUp,
  Clock,
  CreditCard,
  Award,
  Users,
  Globe
} from 'lucide-react';

type Language = 'BR' | 'US' | 'ES';

const TRANSLATIONS = {
  BR: {
    role: "Nail Designer",
    schedule: "Agendar Horário",
    contact: "Fale Comigo",
    instagram: "Instagram",
    reviews: "Avaliações",
    aboutTitle: "Sobre Nina",
    aboutText: "Sou <strong className=\"text-gold font-medium\">Janaína Inácio</strong> (Nina), mãe e empreendedora. Comecei em 2014 no Brasil buscando flexibilidade e transformei necessidade em propósito. Hoje, sou especialista em alongamento natural em Danbury, CT, realçando a beleza de cada mulher.",
    experience: "Experiência",
    clients: "Atendimentos",
    coursesTitle: "Cursos Presenciais",
    courses: [
      { title: "Formando Nails Design", desc: "Treinamento completo do zero ao profissional, ensinando técnica, estrutura, acabamento e posicionamento para formar nail designers seguras, preparadas e prontas para atender e vender." },
      { title: "Nails Expert em Naturalidade", desc: "Especialização avançada para quem deseja dominar alongamentos com aparência natural, leveza, estrutura perfeita e acabamento sofisticado que fideliza clientes exigentes." }
    ],
    coursesInfoText: "Para maiores informações sobre os cursos, clique no botão abaixo",
    coursesButtonText: "Quero me tornar Nail Designer",
    servicesTitle: "Serviços",
    viewAll: "Ver todos e agendar",
    portfolioTitle: "Portfólio",
    viewInstagram: "Ver mais no Instagram",
    faqTitle: "Dúvidas",
    hoursTitle: "Horário",
    hoursText: "Segunda a Sábado com horário marcado.",
    locationTitle: "Localização",
    paymentTitle: "Pagamento",
    paymentText: "Cash, Zelle, Cartão de Crédito/Débito e",
    directionsTitle: "Como Chegar",
    directionsButton: "Como Chegar",
    years: "15 Anos",
    services: [
      {
        category: "Unhas",
        items: [
          { name: "Fullset (Extensão)", desc: "Alongamento com técnica especializada que proporciona unhas resistentes, leves e com acabamento extremamente natural." },
          { name: "Refill (Manutenção)", desc: "Manutenção da extensão para preservar a estrutura, o design e a durabilidade das unhas." },
          { name: "Gel Polish / Esmaltação em Gel", desc: "Esmaltação de longa duração com brilho intenso e acabamento impecável." },
          { name: "Blindagem de Unhas com Gel", desc: "Camada de proteção em gel sobre a unha natural para reforço, maior durabilidade e prevenção de quebras, mantendo aspecto natural e sofisticado." }
        ]
      },
      {
        category: "Pés",
        items: [
          { name: "Pedicure", desc: "Cuidado completo para unhas dos pés, com acabamento limpo, preciso e elegante." },
          { name: "Plástica dos Pés", desc: "Tratamento estético para renovação da pele, promovendo maciez, uniformidade e aparência saudável." },
          { name: "Spa dos Pés", desc: "Protocolo de relaxamento e hidratação profunda que revitaliza, nutre e devolve leveza aos pés." }
        ]
      },
      {
        category: "Mãos",
        items: [
          { name: "Spa das Mãos", desc: "Tratamento de hidratação e relaxamento que melhora a textura da pele, proporcionando toque macio, renovação e cuidado sofisticado." }
        ]
      }
    ],
    faqs: [
      {
        q: "Qual a diferença entre extensão (Fullset) e blindagem de unhas com gel?",
        a: "A extensão (Fullset) alonga as unhas, criando comprimento e formato personalizado. Já a blindagem de unhas com gel é aplicada sobre a unha natural para reforçar, proteger e aumentar a durabilidade sem alterar o tamanho."
      },
      {
        q: "De quanto em quanto tempo preciso fazer a manutenção (Refill)?",
        a: "A manutenção é recomendada a cada 2 a 3 semanas, dependendo do crescimento natural das unhas, para manter a estrutura segura e o acabamento impecável."
      },
      {
        q: "A esmaltação em gel danifica as unhas?",
        a: "Quando aplicada e removida corretamente por profissional qualificada, a esmaltação em gel não danifica as unhas. O cuidado técnico preserva a saúde da unha natural."
      },
      {
        q: "O Spa das Mãos e o Spa dos Pés são apenas estéticos ou também terapêuticos?",
        a: "Além do resultado estético, os protocolos de spa promovem relaxamento, hidratação profunda e melhora da textura da pele, proporcionando bem-estar e cuidado completo."
      }
    ]
  },
  US: {
    role: "Nail Designer",
    schedule: "Book Appointment",
    contact: "Contact Me",
    instagram: "Instagram",
    reviews: "Reviews",
    aboutTitle: "About Nina",
    aboutText: "I'm <strong className=\"text-gold font-medium\">Janaína Inácio</strong> (Nina), mom and entrepreneur. I started in 2014 in Brazil seeking flexibility and turned necessity into purpose. Today, I specialize in natural extensions in Danbury, CT, enhancing every woman's beauty.",
    experience: "Experience",
    clients: "Clients Served",
    coursesTitle: "In-Person Courses",
    courses: [
      { title: "Forming Nail Designers", desc: "Complete training from zero to professional, teaching technique, structure, finish, and positioning to form secure, prepared nail designers ready to serve and sell." },
      { title: "Nails Expert in Naturalness", desc: "Advanced specialization for those who wish to master extensions with natural appearance, lightness, perfect structure, and sophisticated finish that retains demanding clients." }
    ],
    coursesInfoText: "For more information about the courses, click the button below",
    coursesButtonText: "I want to become a Nail Designer",
    servicesTitle: "Services",
    viewAll: "View all and book",
    portfolioTitle: "Portfolio",
    viewInstagram: "See more on Instagram",
    faqTitle: "FAQ",
    hoursTitle: "Hours",
    hoursText: "Monday to Saturday by appointment.",
    locationTitle: "Location",
    paymentTitle: "Payment",
    paymentText: "Cash, Zelle, Credit/Debit Card and",
    directionsTitle: "Get Directions",
    directionsButton: "Get Directions",
    years: "15 Years",
    services: [
      {
        category: "Nails",
        items: [
          { name: "Fullset (Extension)", desc: "Extension with specialized technique providing resistant, lightweight nails with an extremely natural finish." },
          { name: "Refill (Maintenance)", desc: "Extension maintenance to preserve structure, design, and durability of the nails." },
          { name: "Gel Polish", desc: "Long-lasting polish with intense shine and impeccable finish." },
          { name: "Gel Overlay (Blindagem)", desc: "Gel protection layer over natural nail for reinforcement, greater durability, and breakage prevention, maintaining a natural and sophisticated look." }
        ]
      },
      {
        category: "Feet",
        items: [
          { name: "Pedicure", desc: "Complete care for toenails, with a clean, precise, and elegant finish." },
          { name: "Foot Plastic Surgery (Plástica dos Pés)", desc: "Aesthetic treatment for skin renewal, promoting softness, uniformity, and healthy appearance." },
          { name: "Foot Spa", desc: "Relaxation and deep hydration protocol that revitalizes, nourishes, and restores lightness to the feet." }
        ]
      },
      {
        category: "Hands",
        items: [
          { name: "Hand Spa", desc: "Hydration and relaxation treatment that improves skin texture, providing soft touch, renewal, and sophisticated care." }
        ]
      }
    ],
    faqs: [
      {
        q: "What is the difference between extension (Fullset) and gel overlay (Blindagem)?",
        a: "Extension (Fullset) lengthens the nails, creating custom length and shape. Gel overlay is applied over the natural nail to reinforce, protect, and increase durability without changing the length."
      },
      {
        q: "How often do I need maintenance (Refill)?",
        a: "Maintenance is recommended every 2 to 3 weeks, depending on natural nail growth, to keep the structure safe and the finish impeccable."
      },
      {
        q: "Does gel polish damage nails?",
        a: "When applied and removed correctly by a qualified professional, gel polish does not damage nails. Technical care preserves the health of the natural nail."
      },
      {
        q: "Are Hand Spa and Foot Spa just aesthetic or also therapeutic?",
        a: "Besides the aesthetic result, spa protocols promote relaxation, deep hydration, and skin texture improvement, providing well-being and complete care."
      }
    ]
  },
  ES: {
    role: "Diseñadora de Uñas",
    schedule: "Agendar Cita",
    contact: "Contáctame",
    instagram: "Instagram",
    reviews: "Reseñas",
    aboutTitle: "Sobre Nina",
    aboutText: "Soy <strong className=\"text-gold font-medium\">Janaína Inácio</strong> (Nina), madre y emprendedora. Comencé en 2014 en Brasil buscando flexibilidad y transformé la necesidad en propósito. Hoy, me especializo en extensiones naturales en Danbury, CT, realzando la belleza de cada mujer.",
    experience: "Experiencia",
    clients: "Clientes Atendidos",
    coursesTitle: "Cursos Presenciales",
    courses: [
      { title: "Formando Nails Design", desc: "Entrenamiento completo de cero a profesional, enseñando técnica, estructura, acabado y posicionamiento para formar diseñadoras de uñas seguras, preparadas y listas para atender y vender." },
      { title: "Nails Expert en Naturalidad", desc: "Especialización avanzada para quien desea dominar extensiones con apariencia natural, ligereza, estructura perfecta y acabado sofisticado que fideliza clientes exigentes." }
    ],
    coursesInfoText: "Para más información sobre los cursos, haga clic en el botón de abajo",
    coursesButtonText: "Quiero ser Nail Designer",
    servicesTitle: "Servicios",
    viewAll: "Ver todos y agendar",
    portfolioTitle: "Portafolio",
    viewInstagram: "Ver más en Instagram",
    faqTitle: "Preguntas Frecuentes",
    hoursTitle: "Horario",
    hoursText: "Lunes a Sábado con cita previa.",
    locationTitle: "Ubicación",
    paymentTitle: "Pago",
    paymentText: "Efectivo, Zelle, Tarjeta de Crédito/Débito y",
    directionsTitle: "Cómo Llegar",
    directionsButton: "Cómo Llegar",
    years: "15 Años",
    services: [
      {
        category: "Uñas",
        items: [
          { name: "Fullset (Extensión)", desc: "Alargamiento con técnica especializada que proporciona uñas resistentes, ligeras y con un acabado extremadamente natural." },
          { name: "Refill (Mantenimiento)", desc: "Mantenimiento de la extensión para preservar la estructura, el diseño y la durabilidad de las uñas." },
          { name: "Gel Polish / Esmaltado en Gel", desc: "Esmaltado de larga duración con brillo intenso y acabado impecable." },
          { name: "Blindaje de Uñas con Gel", desc: "Capa de protección en gel sobre la uña natural para refuerzo, mayor durabilidad y prevención de roturas, manteniendo un aspecto natural y sofisticado." }
        ]
      },
      {
        category: "Pies",
        items: [
          { name: "Pedicura", desc: "Cuidado completo para uñas de los pies, con acabado limpio, preciso y elegante." },
          { name: "Plástica de los Pies", desc: "Tratamiento estético para renovación de la piel, promoviendo suavidad, uniformidad y apariencia saludable." },
          { name: "Spa de Pies", desc: "Protocolo de relajación e hidratación profunda que revitaliza, nutre y devuelve ligereza a los pies." }
        ]
      },
      {
        category: "Manos",
        items: [
          { name: "Spa de Manos", desc: "Tratamiento de hidratación y relajación que mejora la textura de la piel, proporcionando tacto suave, renovación y cuidado sofisticado." }
        ]
      }
    ],
    faqs: [
      {
        q: "¿Cuál es la diferencia entre extensión (Fullset) y blindaje de uñas con gel?",
        a: "La extensión (Fullset) alarga las uñas, creando longitud y forma personalizada. El blindaje de uñas con gel se aplica sobre la uña natural para reforzar, proteger y aumentar la durabilidad sin alterar el tamaño."
      },
      {
        q: "¿Cada cuánto tiempo necesito hacer el mantenimiento (Refill)?",
        a: "El mantenimiento se recomienda cada 2 a 3 semanas, dependiendo del crecimiento natural de las uñas, para mantener la estructura segura y el acabado impecable."
      },
      {
        q: "¿El esmaltado en gel daña las uñas?",
        a: "Cuando se aplica y retira correctamente por una profesional calificada, el esmaltado en gel no daña las uñas. El cuidado técnico preserva la salud de la uña natural."
      },
      {
        q: "¿El Spa de Manos y el Spa de Pies son solo estéticos o también terapéuticos?",
        a: "Además del resultado estético, los protocolos de spa promueven relajación, hidratación profunda y mejora de la textura de la piel, proporcionando bienestar y cuidado completo."
      }
    ]
  }
};

const PORTFOLIO = [
  "https://linkbioinsta.com/wp-content/uploads/2026/02/Nina-Nail-SPA_2.jpeg",
  "https://linkbioinsta.com/wp-content/uploads/2026/02/Nina-Nail-SPA_3.jpeg",
  "https://linkbioinsta.com/wp-content/uploads/2026/02/Nina-Nail-SPA_4.jpeg",
  "https://linkbioinsta.com/wp-content/uploads/2026/02/Nina-Nail-SPA_1.jpeg"
];

function AccordionItem({ question, answer, key }: { question: string, answer: string, key?: number | string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-4 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left focus:outline-none group"
      >
        <h3 className="text-sm font-medium text-gray-800 pr-4 group-hover:text-gold transition-colors">{question}</h3>
        {isOpen ? <ChevronUp className="h-5 w-5 text-gold flex-shrink-0" /> : <ChevronDown className="h-5 w-5 text-gold flex-shrink-0" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pt-3 text-sm text-gray-500 leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FloatingWhatsApp() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.a
      href="http://wa.me/14752792559"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:bg-[#128C7E] transition-colors flex items-center justify-center"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <MessageCircle className="w-6 h-6" />
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-1 bg-white/30" 
        style={{ scaleX }} 
      />
    </motion.a>
  );
}

function Section({ children, delay = 0 }: { children: ReactNode, delay?: number }) {
  return (
    <motion.section
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>('BR');
  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen bg-white text-gray-800 selection:bg-gold selection:text-white font-sans relative">
      <FloatingWhatsApp />
      
      {/* Language Switcher */}
      <div className="fixed top-5 right-5 z-50 flex gap-2">
        {(['BR', 'US', 'ES'] as Language[]).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            className={`w-7 h-7 rounded-full text-[10px] font-bold flex items-center justify-center shadow-sm transition-all ${
              lang === l 
                ? 'bg-gold text-white' 
                : 'bg-white/90 text-gray-400 hover:text-gold'
            }`}
          >
            {l}
          </button>
        ))}
      </div>
      
      {/* Hero Section */}
      <header className="relative w-full max-w-md mx-auto flex flex-col items-center text-center">
        <div className="w-full aspect-[3/4] relative overflow-hidden rounded-b-3xl shadow-lg">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            src="https://linkbioinsta.com/wp-content/uploads/2026/02/Nina-Nail-SPA.jpeg" 
            alt="Nina Nail SPA" 
            className="w-full h-full object-cover object-top"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 right-0 pb-10 px-6 flex flex-col items-center">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl font-serif text-white mb-2 tracking-tight"
            >
              Nina Nail SPA
            </motion.h1>
            
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-sm text-gold mb-3 uppercase tracking-widest font-medium"
            >
              {t.role}
            </motion.p>

            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex items-center justify-center gap-2 text-white/80 text-sm"
            >
              <MapPin className="w-4 h-4 text-gold" />
              <span>Danbury, CT</span>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Action Buttons Section */}
      <section className="w-full max-w-md mx-auto px-6 -mt-6 relative z-10 flex flex-col gap-4">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col gap-4"
        >
          <motion.a 
            href="https://nina-nails-llc.square.site" 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gold text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-gold-dark transition-all shadow-lg hover:shadow-xl"
          >
            <Calendar className="w-5 h-5" />
            {t.schedule}
          </motion.a>
          <motion.a 
            href="http://wa.me/14752792559" 
            target="_blank" 
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-white border border-gray-200 text-gray-800 py-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-gray-50 hover:border-gold/50 transition-all shadow-md hover:shadow-lg"
          >
            <MessageCircle className="w-5 h-5 text-gold" />
            {t.contact}
          </motion.a>
        </motion.div>
      </section>

      <main className="w-full max-w-md mx-auto px-6 mt-16 flex flex-col gap-20">
        
        {/* About Section */}
        <Section>
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px bg-gray-200 flex-1"></div>
            <h2 className="text-2xl font-serif text-gold italic">{t.aboutTitle}</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>
          
          <div className="bg-gray-50 rounded-2xl p-8 relative overflow-hidden shadow-sm border border-gray-100">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gold/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
            <p className="text-sm text-gray-600 leading-relaxed mb-8 relative z-10 font-light" dangerouslySetInnerHTML={{ __html: t.aboutText }}></p>
            
            <div className="grid grid-cols-2 gap-6 relative z-10 border-t border-gray-200 pt-6">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-gold">
                  <Award className="w-5 h-5" />
                  <span className="font-serif font-medium text-xl text-black">{t.years}</span>
                </div>
                <span className="text-xs text-gray-400 uppercase tracking-wider font-medium">{t.experience}</span>
              </div>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-gold">
                  <Users className="w-5 h-5" />
                  <span className="font-serif font-medium text-xl text-black">500+</span>
                </div>
                <span className="text-xs text-gray-400 uppercase tracking-wider font-medium">{t.clients}</span>
              </div>
            </div>
          </div>
        </Section>

        {/* Courses Section */}
        <Section>
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px bg-gray-200 flex-1"></div>
            <h2 className="text-2xl font-serif text-gold italic">{t.coursesTitle}</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>

          <div className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 px-6 py-2">
            {t.courses.map((course, idx) => (
              <AccordionItem key={idx} question={course.title} answer={course.desc} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 mb-4 font-light">{t.coursesInfoText}</p>
            <motion.a 
              href={`https://wa.me/14752792559?text=${encodeURIComponent("Vim pelo seu link bio, gostaria de informações sobre os cursos")}`}
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-[#25D366] text-white py-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-[#128C7E] transition-all shadow-lg hover:shadow-xl"
            >
              <MessageCircle className="w-5 h-5" />
              {t.coursesButtonText}
            </motion.a>
          </div>
        </Section>

        {/* Services Section */}
        <Section>
          <div className="flex justify-center mb-6">
            <img 
              src="https://linkbioinsta.com/wp-content/uploads/2026/02/Nina-Nail-Spa-Logo.png" 
              alt="Nina Nail SPA Logo" 
              className="w-36 h-auto opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px bg-gray-200 flex-1"></div>
            <h2 className="text-2xl font-serif text-gold italic">{t.servicesTitle}</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>

          <div className="flex flex-col gap-10">
            {t.services.map((category, idx) => (
              <div key={idx} className="relative">
                <h3 className="text-xs uppercase tracking-widest text-gold mb-6 font-bold border-b border-gray-100 pb-2 inline-block">{category.category}</h3>
                <div className="flex flex-col gap-6">
                  {category.items.map((service, sIdx) => (
                    <div key={sIdx} className="group pl-4 border-l-2 border-gray-100 hover:border-gold transition-colors duration-300">
                      <h4 className="text-lg font-serif text-gray-900 mb-2 group-hover:text-gold transition-colors">{service.name}</h4>
                      <p className="text-sm text-gray-500 leading-relaxed font-light">{service.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 flex justify-center">
            <motion.a 
              href="https://nina-nails-llc.square.site" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-black text-white rounded-full text-sm font-medium hover:bg-gold transition-colors shadow-lg hover:shadow-xl"
            >
              {t.viewAll}
            </motion.a>
          </div>
        </Section>

        {/* Portfolio Section */}
        <Section>
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px bg-gray-200 flex-1"></div>
            <h2 className="text-2xl font-serif text-gold italic">{t.portfolioTitle}</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {PORTFOLIO.map((img, idx) => (
              <div key={idx} className="aspect-[4/5] rounded-2xl overflow-hidden bg-gray-100 shadow-sm group">
                <img 
                  src={img} 
                  alt={`Trabalho ${idx + 1}`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <motion.a 
              href="https://www.instagram.com/ninanail_spa" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-sm text-gray-500 hover:text-gold transition-colors uppercase tracking-wider font-medium flex items-center gap-2 group"
            >
              <Instagram className="w-4 h-4 group-hover:text-gold transition-colors" />
              {t.viewInstagram}
            </motion.a>
          </div>
        </Section>

        {/* FAQ Section */}
        <Section>
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px bg-gray-200 flex-1"></div>
            <h2 className="text-2xl font-serif text-gold italic">{t.faqTitle}</h2>
            <div className="h-px bg-gray-200 flex-1"></div>
          </div>

          <div className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 px-6 py-2">
            {t.faqs.map((faq, idx) => (
              <AccordionItem key={idx} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </Section>

        {/* Info & Footer */}
        <Section>
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 flex flex-col gap-8 shadow-sm">
            <div className="flex gap-5 items-start">
              <div className="bg-white p-3 rounded-full shadow-sm text-gold">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1 uppercase tracking-wide">{t.hoursTitle}</h3>
                <p className="text-sm text-gray-500 font-light">{t.hoursText}</p>
              </div>
            </div>
            
            <div className="flex gap-5 items-start">
              <div className="bg-white p-3 rounded-full shadow-sm text-gold">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1 uppercase tracking-wide">{t.locationTitle}</h3>
                <p className="text-sm text-gray-500 font-light">10 Stratton pl, Danbury CT</p>
              </div>
            </div>

            <div className="flex gap-5 items-start">
              <div className="bg-white p-3 rounded-full shadow-sm text-gold">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-1 uppercase tracking-wide">{t.paymentTitle}</h3>
                <p className="text-sm text-gray-500 font-light leading-relaxed">
                  {t.paymentText}{' '}
                  <a href="https://account.venmo.com/u/Janaina_Inacio" target="_blank" rel="noopener noreferrer" className="text-gold font-medium hover:underline">
                    Venmo
                  </a>.
                </p>
              </div>
            </div>
          </div>
        </Section>

        {/* Google Maps Section */}
        <Section>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px bg-gray-200 flex-1"></div>
              <h2 className="text-2xl font-serif text-gold italic">{t.directionsTitle}</h2>
              <div className="h-px bg-gray-200 flex-1"></div>
            </div>

            <motion.a 
              href="https://www.google.com/maps/dir/?api=1&destination=10+Stratton+pl,+Danbury+CT" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="block w-full aspect-video rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow relative group"
            >
              <iframe 
                src="https://maps.google.com/maps?q=10+Stratton+pl,+Danbury+CT&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                className="pointer-events-none w-full h-full"
                title="Google Maps"
              ></iframe>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <MapPin className="w-6 h-6 text-gold" />
                </div>
              </div>
            </motion.a>

            <motion.a 
              href="https://www.google.com/maps/dir/?api=1&destination=10+Stratton+pl,+Danbury+CT" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-white border border-gray-200 text-gray-800 py-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-gray-50 hover:border-gold/50 transition-all shadow-sm hover:shadow-md"
            >
              <MapPin className="w-5 h-5 text-gold" />
              {t.directionsButton}
            </motion.a>

            <motion.a 
              href="https://g.page/r/CdraKKyl2IV9EBM/review" 
              target="_blank" 
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-white border border-gray-200 text-gray-800 py-4 rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-gray-50 hover:border-gold/50 transition-all shadow-sm hover:shadow-md"
            >
              <Star className="w-5 h-5 text-gold" />
              Nos Avalie no Google
            </motion.a>
          </div>
        </Section>

      </main>

      <footer className="mt-20 py-10 bg-[#AD9551] text-black text-center text-xs uppercase tracking-widest font-light w-full">
        <p className="mb-2">© {new Date().getFullYear()} Nina Nail SPA</p>
        <p className="mb-2">10 Stratton Pl, Danbury CT</p>
        <p>(475) 279-2559</p>
      </footer>
    </div>
  );
}

// ============================================
// CONFIGURACIÓN DE CONTACTO
// ============================================
const WHATSAPP_NUMERO = "51940216471";
const WHATSAPP_MENSAJE_DEFAULT = "Hola, me gustaría recibir asesoría de GR Consultores.";

function abrirWhatsApp(event, mensaje) {
    if (event) event.preventDefault();
    const texto = encodeURIComponent(mensaje || WHATSAPP_MENSAJE_DEFAULT);
    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${texto}`;
    window.open(url, '_blank', 'noopener');
}

// ============================================
// DATOS DE LOS SERVICIOS
// ============================================
const servicios = {
    contable: {
        titulo: "Servicios Contables",
        descripcion: "Llevamos la contabilidad completa de tu empresa cumpliendo con todas las normativas peruanas y el Plan Contable General Empresarial (PCGE).",
        items: [
            "Registro de operaciones contables mensuales",
            "Elaboración de Estados Financieros (EE.FF.)",
            "Libros contables electrónicos (PLE) ante SUNAT",
            "Conciliaciones bancarias",
            "Análisis financiero y reportes gerenciales",
            "Cierre contable anual y declaración jurada"
        ]
    },
    laboral: {
        titulo: "Asesoría Laboral",
        descripcion: "Gestionamos integralmente los recursos humanos de tu empresa cumpliendo con la legislación laboral peruana, SUNAFIL y el MINTRA.",
        items: [
            "Elaboración de planilla electrónica (PLAME)",
            "Cálculo de CTS, gratificaciones, vacaciones y utilidades",
            "Contratos laborales y liquidaciones",
            "Inscripción de trabajadores en T-Registro",
            "Auditorías laborales preventivas",
            "Defensa ante inspecciones de SUNAFIL"
        ]
    },
    tributaria: {
        titulo: "Asesoría Tributaria",
        descripcion: "Optimizamos la carga tributaria de tu empresa garantizando el cumplimiento de las obligaciones ante SUNAT y aprovechando los beneficios fiscales vigentes.",
        items: [
            "Declaraciones mensuales PDT 621 e IGV",
            "Declaración Anual del Impuesto a la Renta",
            "Planeamiento tributario empresarial",
            "Acogimiento a regímenes (NRUS, RER, MYPE, General)",
            "Atención de fiscalizaciones y requerimientos SUNAT",
            "Devolución de impuestos y saldos a favor"
        ]
    },
    legal: {
        titulo: "Asesoría Legal",
        descripcion: "Brindamos respaldo legal integral para que tu empresa opere con seguridad jurídica en el marco normativo peruano.",
        items: [
            "Constitución de empresas (EIRL, SAC, SRL y otros tipos societarios)",
            "Elaboración y revisión de minuta de constitución",
            "Inscripción de empresas en SUNARP",
            "Trámite y gestión de RUC ante SUNAT",
            "Obtención de vigencia de poder",
            "Solicitud de copias literales y certificados registrales",
            "Modificación de estatutos",
            "Regularización y actualización registral de empresas",
            "Seguimiento y subsanación de observaciones registrales",
            "Asesoría en formalización empresarial y cumplimiento legal"
        ]
    }
};

// ============================================
// PREGUNTAS FRECUENTES (FAQ)
// ============================================
const preguntasFrecuentes = [
    {
        categoria: "contable",
        pregunta: "¿Qué incluye el servicio mensual de contabilidad?",
        respuesta: " Incluye el registro de operaciones contables, la elaboración de estados financieros, la presentación de libros electrónicos mediante el SUNAT SIRE y el PLE, conciliaciones bancarias y reportes gerenciales mensuales."
    },
    {
        categoria: "contable",
        pregunta: "¿Trabajan con todos los regímenes tributarios?",
        respuesta: "Sí. Atendemos a empresas en el Nuevo RUS, Régimen Especial (RER), Régimen MYPE Tributario y Régimen General. Te asesoramos para escoger el régimen más conveniente para tu negocio."
    },
    {
        categoria: "contable",
        pregunta: "¿Puedo cambiar de contador a mitad de año?",
        respuesta: "Sí, puedes hacerlo en cualquier momento. Nosotros nos encargamos de revisar tu información histórica, regularizar pendientes y dar continuidad inmediata a tu contabilidad."
    },
    {
        categoria: "laboral",
        pregunta: "¿Realizan el cálculo de planilla, CTS y gratificaciones?",
        respuesta: "Sí. Elaboramos la planilla electrónica (PLAME), calculamos CTS, gratificaciones, vacaciones, utilidades y liquidaciones. También gestionamos altas y bajas en el T-Registro."
    },
    {
        categoria: "laboral",
        pregunta: "¿Qué pasa si SUNAFIL me notifica una inspección?",
        respuesta: "Nos hacemos cargo de toda la defensa: preparamos descargos, documentación y acompañamos a tu empresa durante la fiscalización para evitar o minimizar sanciones."
    },
    {
        categoria: "tributaria",
        pregunta: "¿Cómo puedo reducir legalmente la carga tributaria de mi empresa?",
        respuesta: "A través de un planeamiento tributario adecuado: elección del régimen correcto, aprovechamiento de gastos deducibles, beneficios MYPE y aplicación de créditos fiscales vigentes."
    },
    {
        categoria: "tributaria",
        pregunta: "¿Qué hago si SUNAT me notifica una fiscalización?",
        respuesta: "Atiende la notificación de inmediato. Nosotros revisamos el alcance, preparamos los descargos, ordenamos la documentación y representamos a tu empresa durante todo el procedimiento."
    },
    {
        categoria: "tributaria",
        pregunta: "¿Tramitan devoluciones de IGV y saldos a favor?",
        respuesta: "Sí. Gestionamos solicitudes de devolución de IGV, saldos a favor del exportador y saldos a favor del Impuesto a la Renta, desde el expediente hasta el seguimiento ante SUNAT."
    },
    {
        categoria: "legal",
        pregunta: "¿Cuánto demora constituir una empresa (EIRL, SAC o SRL)?",
        respuesta: "Aproximadamente entre 7 y 15 días hábiles, dependiendo de la SUNARP. Nosotros nos encargamos de la minuta, escritura pública, inscripción registral y obtención de RUC."
    },
    {
        categoria: "legal",
        pregunta: "¿Pueden modificar los estatutos de mi empresa?",
        respuesta: "Sí. Modificamos objeto social, capital, gerencia, denominación, domicilio fiscal y cualquier cláusula que requiera actualización, incluyendo la inscripción en SUNARP."
    },
    {
        categoria: "legal",
        pregunta: "¿Tramitan vigencia de poder y certificados registrales?",
        respuesta: "Sí. Obtenemos vigencia de poder, copias literales, certificados de gravamen y demás certificaciones de SUNARP que tu empresa requiera para licitaciones, trámites bancarios o contratos."
    }
];

// ============================================
// AOS - ANIMACIONES AL SCROLL
// ============================================
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80,
        delay: 0
    });
}

// ============================================
// BARRA DE PROGRESO DE SCROLL
// ============================================
const scrollProgress = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    if (scrollProgress) scrollProgress.style.width = progress + '%';
});

// ============================================
// MENÚ MÓVIL
// ============================================
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

function toggleMenu(forzarCerrar = false) {
    if (forzarCerrar) {
        navMenu.classList.remove('activo');
        document.body.classList.remove('menu-abierto');
        return;
    }
    navMenu.classList.toggle('activo');
    document.body.classList.toggle('menu-abierto');
}

menuToggle.addEventListener('click', () => toggleMenu());

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => toggleMenu(true));
});

// Cerrar menú al hacer clic en el backdrop
document.addEventListener('click', (e) => {
    if (document.body.classList.contains('menu-abierto') &&
        !navMenu.contains(e.target) &&
        !menuToggle.contains(e.target)) {
        toggleMenu(true);
    }
});

// ============================================
// SCROLL SUAVE
// ============================================
function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================
// HEADER SCROLLED + BOTÓN FLOTANTE IR ARRIBA
// ============================================
const header = document.getElementById('header');
const btnArriba = document.getElementById('btn-arriba');

window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
        btnArriba.classList.add('visible');
    } else {
        btnArriba.classList.remove('visible');
    }
});

// ============================================
// HERO CARRUSEL
// ============================================
const heroSlides = document.querySelectorAll('.hero-slide');
const heroDots = document.querySelectorAll('.hero-dot');
const heroPrev = document.getElementById('hero-prev');
const heroNext = document.getElementById('hero-next');
let heroIndex = 0;
let heroAuto;

function mostrarHeroSlide(index) {
    heroSlides.forEach((s, i) => s.classList.toggle('activo', i === index));
    heroDots.forEach((d, i) => d.classList.toggle('activo', i === index));
    heroIndex = index;
}

function siguienteHeroSlide() {
    mostrarHeroSlide((heroIndex + 1) % heroSlides.length);
}

function anteriorHeroSlide() {
    mostrarHeroSlide((heroIndex - 1 + heroSlides.length) % heroSlides.length);
}

function reiniciarAutoplayHero() {
    clearInterval(heroAuto);
    heroAuto = setInterval(siguienteHeroSlide, 6000);
}

heroNext.addEventListener('click', () => { siguienteHeroSlide(); reiniciarAutoplayHero(); });
heroPrev.addEventListener('click', () => { anteriorHeroSlide(); reiniciarAutoplayHero(); });

heroDots.forEach(dot => {
    dot.addEventListener('click', () => {
        mostrarHeroSlide(parseInt(dot.dataset.slide));
        reiniciarAutoplayHero();
    });
});

reiniciarAutoplayHero();

// Pausar autoplay al pasar mouse sobre hero
const heroSection = document.querySelector('.hero');
if (heroSection) {
    heroSection.addEventListener('mouseenter', () => clearInterval(heroAuto));
    heroSection.addEventListener('mouseleave', reiniciarAutoplayHero);
}

// ============================================
// PARALLAX EN HERO
// ============================================
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                heroSlides.forEach(slide => {
                    slide.style.backgroundPositionY = `${50 + scrolled * 0.15}%`;
                });
                const overlay = document.querySelector('.hero-slide.activo .hero-overlay');
                if (overlay) overlay.style.transform = `translateY(${scrolled * 0.3}px)`;
            }
            ticking = false;
        });
        ticking = true;
    }
});

// ============================================
// BOTONES DE SERVICIOS - MOSTRAR DETALLE
// ============================================
const botonesServicios = document.querySelectorAll('.btn-servicio');
const infoServicio = document.getElementById('info-servicio');

function mostrarDetalleServicio(tipo) {
    botonesServicios.forEach(b => b.classList.toggle('activo', b.dataset.servicio === tipo));
    const data = servicios[tipo];
    infoServicio.innerHTML = `
        <h3>${data.titulo}</h3>
        <p>${data.descripcion}</p>
        <ul>
            ${data.items.map(item => `<li>${item}</li>`).join('')}
        </ul>
        <a class="btn btn-primary" href="#contacto" style="display:inline-block;margin-top:24px;text-decoration:none;">
            Solicitar este servicio
        </a>
    `;
}

botonesServicios.forEach(btn => {
    btn.addEventListener('click', () => mostrarDetalleServicio(btn.dataset.servicio));
});

mostrarDetalleServicio('contable');

// ============================================
// CONTADORES ANIMADOS DEL HERO
// ============================================
const counters = document.querySelectorAll('.counter');
let contadoresIniciados = false;

function animarContadores() {
    if (contadoresIniciados) return;
    contadoresIniciados = true;

    counters.forEach(counter => {
        const target = +counter.parentElement.dataset.target;
        const incremento = target / 80;
        let current = 0;

        const actualizar = () => {
            current += incremento;
            if (current < target) {
                counter.innerText = Math.ceil(current);
                requestAnimationFrame(actualizar);
            } else {
                counter.innerText = target + (target === 98 ? '%' : '+');
            }
        };
        actualizar();
    });
}

const statsBar = document.querySelector('.hero-stats-bar');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) animarContadores();
    });
}, { threshold: 0.3 });

if (statsBar) statsObserver.observe(statsBar);

// ============================================
// PREGUNTAS FRECUENTES (FAQ) - INTERACTIVO
// ============================================
const faqLista = document.getElementById('faq-lista');
const faqCategoriaBotones = document.querySelectorAll('.faq-cat-btn');
let categoriaActual = 'todas';

function renderFAQ() {
    if (!faqLista) return;

    const filtradas = categoriaActual === 'todas'
        ? preguntasFrecuentes
        : preguntasFrecuentes.filter(p => p.categoria === categoriaActual);

    faqLista.innerHTML = filtradas.map((item, i) => `
        <div class="faq-item" data-cat="${item.categoria}">
            <button class="faq-pregunta" data-index="${i}">
                <span class="faq-cat-tag faq-cat-${item.categoria}">${item.categoria}</span>
                <span class="faq-texto">${item.pregunta}</span>
                <span class="faq-flecha">+</span>
            </button>
            <div class="faq-respuesta">
                <p>${item.respuesta}</p>
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.faq-pregunta').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const yaAbierta = item.classList.contains('abierta');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('abierta'));
            if (!yaAbierta) item.classList.add('abierta');
        });
    });
}

faqCategoriaBotones.forEach(btn => {
    btn.addEventListener('click', () => {
        faqCategoriaBotones.forEach(b => b.classList.remove('activo'));
        btn.classList.add('activo');
        categoriaActual = btn.dataset.categoria;
        renderFAQ();
    });
});

renderFAQ();

// ============================================
// TESTIMONIOS CARRUSEL
// ============================================
const testimonios = document.querySelectorAll('.testimonio-card');
const testDots = document.querySelectorAll('.testimonio-dot');
const testPrev = document.getElementById('testimonio-prev');
const testNext = document.getElementById('testimonio-next');
let testIndex = 0;
let testAuto;

function mostrarTestimonio(index) {
    testimonios.forEach((t, i) => t.classList.toggle('activo', i === index));
    testDots.forEach((d, i) => d.classList.toggle('activo', i === index));
    testIndex = index;
}

function siguienteTestimonio() {
    mostrarTestimonio((testIndex + 1) % testimonios.length);
}

function anteriorTestimonio() {
    mostrarTestimonio((testIndex - 1 + testimonios.length) % testimonios.length);
}

function reiniciarAutoplayTest() {
    clearInterval(testAuto);
    testAuto = setInterval(siguienteTestimonio, 7000);
}

if (testNext) testNext.addEventListener('click', () => { siguienteTestimonio(); reiniciarAutoplayTest(); });
if (testPrev) testPrev.addEventListener('click', () => { anteriorTestimonio(); reiniciarAutoplayTest(); });

testDots.forEach(dot => {
    dot.addEventListener('click', () => {
        mostrarTestimonio(parseInt(dot.dataset.slide));
        reiniciarAutoplayTest();
    });
});

reiniciarAutoplayTest();

// ============================================
// FORMULARIO DE CONTACTO - VALIDACIÓN REAL
// ============================================
const validaciones = {
    nombre: {
        validar: (v) => v.trim().length >= 3,
        mensaje: 'Ingresa al menos 3 caracteres'
    },
    email: {
        validar: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
        mensaje: 'Ingresa un correo electrónico válido'
    },
    telefono: {
        validar: (v) => /^[0-9+\s\-()]{6,15}$/.test(v.trim()),
        mensaje: 'Ingresa un número de teléfono válido (6-15 dígitos)'
    },
    select: {
        validar: (v) => v !== '',
        mensaje: 'Selecciona un servicio'
    },
    mensaje: {
        validar: (v) => v.trim().length >= 10,
        mensaje: 'Cuéntanos un poco más (mínimo 10 caracteres)'
    }
};

function validarCampo(campo) {
    const tipo = campo.dataset.validate;
    const valor = campo.value;
    const errorEl = document.querySelector(`[data-error-for="${campo.id}"]`);
    const regla = validaciones[tipo];

    if (!regla) return true;

    const esValido = regla.validar(valor);

    campo.classList.remove('valid', 'invalid');
    if (errorEl) errorEl.classList.remove('activo');

    if (valor.length > 0 || campo.dataset.tocado === 'true') {
        if (esValido) {
            campo.classList.add('valid');
        } else {
            campo.classList.add('invalid');
            if (errorEl) {
                errorEl.textContent = regla.mensaje;
                errorEl.classList.add('activo');
            }
        }
    }

    return esValido;
}

// Validación en tiempo real
document.querySelectorAll('[data-validate]').forEach(campo => {
    campo.addEventListener('input', () => validarCampo(campo));
    campo.addEventListener('blur', () => {
        campo.dataset.tocado = 'true';
        validarCampo(campo);
    });
    campo.addEventListener('change', () => validarCampo(campo));
});

function enviarFormulario(event) {
    event.preventDefault();

    const campos = document.querySelectorAll('[data-validate]');
    let formValido = true;

    campos.forEach(campo => {
        campo.dataset.tocado = 'true';
        if (!validarCampo(campo)) formValido = false;
    });

    if (!formValido) {
        mostrarModal(
            'Revisa el formulario',
            'Por favor corrige los campos marcados en rojo antes de enviar tu mensaje.'
        );
        const primerError = document.querySelector('.invalid');
        if (primerError) primerError.focus();
        return;
    }

    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const servicio = document.getElementById('servicio-interes').value;
    const mensaje = document.getElementById('mensaje').value.trim();

    const textoWhatsApp =
        `Hola, soy ${nombre}.%0A` +
        `Servicio de interés: ${servicio}.%0A` +
        `Teléfono: ${telefono}.%0A` +
        `Correo: ${email}.%0A%0A` +
        encodeURIComponent(mensaje);

    window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${textoWhatsApp}`, '_blank');

    mostrarModal(
        '¡Solicitud enviada!',
        `Gracias ${nombre}, te redirigimos a WhatsApp para que un asesor de GR Consultores Empresariales te atienda. También puedes escribirnos a kgonzalesgr@gmail.com.`
    );

    document.getElementById('form-contacto').reset();
    document.querySelectorAll('[data-validate]').forEach(c => {
        c.classList.remove('valid', 'invalid');
        c.dataset.tocado = 'false';
        const err = document.querySelector(`[data-error-for="${c.id}"]`);
        if (err) err.classList.remove('activo');
    });
}

// ============================================
// MODAL
// ============================================
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modal-close');
const modalTitulo = document.getElementById('modal-titulo');
const modalMensaje = document.getElementById('modal-mensaje');

function mostrarModal(titulo, mensaje) {
    modalTitulo.innerText = titulo;
    modalMensaje.innerText = mensaje;
    modal.classList.add('activo');
}

function cerrarModal() {
    modal.classList.remove('activo');
}

modalClose.addEventListener('click', cerrarModal);
modal.addEventListener('click', (e) => { if (e.target === modal) cerrarModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrarModal(); });

// ============================================
// TECLADO - NAVEGAR HERO CON FLECHAS
// ============================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { anteriorHeroSlide(); reiniciarAutoplayHero(); }
    if (e.key === 'ArrowRight') { siguienteHeroSlide(); reiniciarAutoplayHero(); }
});

console.log('%cGR Consultores Empresariales', 'color:#b8860b;font-size:18px;font-weight:bold;');

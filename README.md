<div align="center">

# ✚ Farmacia Del Port · Dénia

**Porque tu salud nos importa.**

Web oficial de **Farmacia Del Port** en Dénia (C/ del Marqués de Campo, 66, C, 03700 Dénia, Alicante).  
Diseñada para ofrecer una presencia cercana, clara y adaptada a móvil y ordenador, con información de ofertas, servicios, equipo, marcas y contacto directo con la farmacia *(sin tienda online)*.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Desplegado_en-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![Instagram](https://img.shields.io/badge/Instagram-@farmaciaelportdenia__-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/farmaciaelportdenia_/)

</div>

---

## 📍 Sobre la farmacia

- **Dirección:** C/ del Marqués de Campo, 66, C, 03700 Dénia, Alicante
- **Teléfono:** [+34 966 022 036](tel:+34966022036)
- **Correo:** `farmaciadelportdenia@gmail.com`
- **Horario:**
  - Lunes a Sábado: `09:00 – 21:00`
  - Domingos: `10:00 – 14:30` *(hasta enero)*
- **Instagram:** [@farmaciaelportdenia_](https://www.instagram.com/farmaciaelportdenia_/)

---

## 🗺️ Estructura de la web

Cada sección cuenta con su propia página independiente para una navegación cómoda desde el menú superior:

| Ruta | Sección | Qué incluye |
| :--- | :--- | :--- |
| `/` | **Inicio** | Portada de bienvenida, horarios, accesos rápidos e índice visual |
| `/ofertas` | **Rebajas y Ofertas** | Promociones mensuales con filtro por categoría *(recogida en farmacia)* |
| `/servicios` | **Servicios** | Atención farmacéutica, dermocosmética, SPD, control de tensión, infantil y nutrición |
| `/espacio` | **Nuestro Espacio** | Galería fotográfica de la farmacia en Dénia |
| `/nosotros` | **Sobre Nosotros** | Historia de la farmacia y presentación del equipo |
| `/marcas` | **Marcas** | Laboratorios de dermocosmética, fotoprotección y bienestar |
| `/contacto` | **Contacto y Encargos** | Mapa interactivo en Dénia + formulario directo al correo de la farmacia |
| `/aviso-legal` | **Aviso Legal** | Información legal conforme a la LSSI-CE |
| `/politica-privacidad` | **Privacidad** | Tratamiento de datos del formulario conforme al RGPD |
| `/politica-cookies` | **Cookies** | Información sobre cookies técnicas |

---

## ✉️ Formularios por correo

El formulario de `/contacto` envía las consultas y encargos directamente al correo de la farmacia a través de la API route `/api/contact` conectada a **Resend**, incluyendo:

- Validación de campos obligatorios y aceptación de la Política de Privacidad.
- Protección anti-spam invisible (*honeypot*).
- Respuesta clara en pantalla tras el envío.

---

## 🚀 Despliegue en Vercel

El repositorio está conectado a **Vercel**, por lo que cada `push` a la rama `main` publica automáticamente la nueva versión en producción (y en el dominio **`farmaciadelport.es`**).

### Variables de entorno necesarias en Vercel

Configurar en **Project Settings → Environment Variables**:

```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxx
PHARMACY_CONTACT_EMAIL=farmaciadelportdenia@gmail.com
RESEND_FROM_EMAIL=Farmacia Del Port <onboarding@resend.dev>
```

> **Nota:** Una vez verificado el dominio `farmaciadelport.es` en Resend, `RESEND_FROM_EMAIL` puede configurarse con una dirección propia del dominio (por ejemplo, `web@farmaciadelport.es`).

---

## 🧰 Stack técnico

- **Framework:** Next.js 16 (App Router) + React 19
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS v4 + `EB Garamond` & `Plus Jakarta Sans`
- **Iconos:** Lucide React + SVG personalizado del logotipo
- **Correo transaccional:** Resend
- **Hosting y CI/CD:** GitHub + Vercel

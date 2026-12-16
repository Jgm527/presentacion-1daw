# Manual de identidad visual y dirección de arte

> **Apple Design Language · Liquid Glass · Grained Gradients**
> Documento de referencia para agentes y personas que trabajen en este repo.
> Resume el manual de dirección de arte del taller y lo traduce a decisiones
> implementables en `themes/apple/theme.css` y `slides.mdx`.

La dirección de arte no consiste en copiar iOS: es una identidad propia que combina
**Apple** (estructura), **Liquid Glass** (superficies funcionales) y **Grained Gradients**
(atmósfera).

Reparto conceptual de la identidad: **40% atmósfera · 35% estructura · 15% materiales · 10% motion**.

**Regla de oro:** no todo tiene que parecer cristal, no todo tiene que tener degradado,
no todo tiene que moverse. La elegancia surge de combinar superficies distintas y dar a
cada una una función.

---

## 1. ADN Apple

### Cinco pilares

| Pilar | Traducción visual |
|---|---|
| Simplicity | Eliminar todo lo que no aporta valor. |
| Clarity | Jerarquía visual y lectura inmediata. |
| Depth | Capas, transparencias y materiales. |
| Harmony | Consistencia de formas, proporciones y espacios. |
| Fluidity | Interacciones naturales y transiciones continuas. |

### Personalidad

Sofisticación, innovación, claridad, naturalidad, exclusividad, precisión, calidez,
ligereza y confianza. No futurista ni industrial; tampoco ciencia ficción. La sensación
es la de un producto tecnológico muy bien diseñado donde cada decisión parece deliberada.

### Tres universos

- **APPLE** → estructura: minimalismo, tipografía, proporciones, orden.
- **LIQUID** → superficies: transparencia, refracción, profundidad.
- **GRAIN** → atmósfera: textura, color, calidez, personalidad.

---

## 2. Composición y jerarquía

El minimalismo no es vacío: cada elemento tiene una razón de existir.

**Espacio negativo** sirve para separar conceptos, dar protagonismo, aislar imágenes,
evitar saturación, crear ritmo y transmitir sofisticación. No hay que ocupar toda la pantalla.

**Jerarquía de una sección:** eyebrow → headline → subheadline → visual → contenido de apoyo → acción.

**Equilibrio contenido/decoración:**
- superficie llamativa → texto sencillo;
- fondo con color → tarjetas discretas;
- tipografía enorme → secundarios reducidos;
- con cristal, el contenido de detrás aporta parte de la riqueza visual.

---

## 3. Paleta cromática

Base neutral; el color entra por degradados y acentos.

### Neutrales

| Color | Aplicación |
|---|---|
| `#FFFFFF` | Superficies principales. |
| `#F5F5F7` | Fondo claro principal. |
| `#E8E8ED` | Superficies secundarias. |
| `#D2D2D7` | Divisores y bordes. |
| `#86868B` | Texto secundario. |
| `#1D1D1F` | Texto principal y fondos oscuros. |

### Acentos (saturación moderada, luminosidad alta)

`#6E9FFF` azul · `#9B8CFF` violeta · `#F0A7C9` rosa · `#83D9CB` menta · `#F2B67A` melocotón · `#F5D98A` amarillo

### Oscura

`#09090B` · `#17171C` · `#25252C`

El modo oscuro no es invertir el claro: superficies diferenciadas, texto claro, acentos
controlados, degradados más luminosos y cristal adaptado.

### Distribución orientativa

48% neutrales claros · 22% blanco · 12% texto/superficies oscuras · 14% degradados · 4% acentos.

---

## 4. Grained Gradients (señal distintiva)

El degradado aporta color, profundidad y emoción; el grano rompe la perfección digital.
Juntos dan una estética cálida y propia, no una plantilla SaaS.

### Familias de degradado

| Familia | Combinación | Sensación |
|---|---|---|
| Dreamy | `#7FA9FF → #A99BFF → #F2A9D0` | Suave, creativa, tecnológica. |
| Warm | `#F5B28D → #F2A1B8 → #D7B5EC` | Cálida y humana. |
| Deep | `#123E72 → #387DCE → #A49AFF` | Sofisticada y tecnológica. |
| Fresh | `#9DD9C5 → #D4E8B1 → #F5DCA3` | Ligera y optimista. |

### Cómo construir uno

1. Base cromática.
2. Zona principal de iluminación.
3. Segunda zona de color que aporte contraste.
4. Transición difusa entre ambas.
5. Grano uniforme encima.

Evitar: manchas con límites evidentes, contrastes muy fuertes, fluorescentes y arcoíris.

### El grano

Fino, homogéneo y casi imperceptible. Rompe la uniformidad sin parecer suciedad.
Partículas pequeñas, distribución aleatoria, intensidad uniforme, sin patrón visible,
sin ruido de color excesivo y sin alterar la legibilidad.

| Intensidad | Uso |
|---|---|
| Muy baja | Fondos generales y superficies secundarias. |
| Baja | Tarjetas con degradado. |
| Media | Portadas y elementos protagonistas. |
| Alta | Evitar salvo experimentación puntual. |

### Dónde usar degradado

| Ubicación | Intensidad |
|---|---|
| Hero / portadas de sección | Alta |
| Tarjeta protagonista | Media-alta |
| Tarjetas Bento secundarias | Baja |
| Fondos de contenido | Muy baja o inexistente |
| Botones | Muy baja |
| Navegación | Evitar |

### Grano + cristal

- Fondo: expresivo y texturizado.
- Cristal: limpio y translúcido, encima.
- Texto: preciso y legible.
- El grano va **detrás** del cristal, no encima de todo.

---

## 5. Liquid Glass

No es un blanco con transparencia y blur: es un material que modifica la luz, refracta,
tiene bordes ópticos y responde al movimiento.

### Cinco propiedades

1. **Transparency** — se percibe lo de detrás.
2. **Blur** — separa capas y mejora la legibilidad.
3. **Refraction / lensing** — luz concentrada en los bordes.
4. **Specular highlights** — reflejos que sugieren superficie cristalina.
5. **Depth** — sombras suaves y separación espacial.

### Dos variantes

- **Regular Glass**: más material y legibilidad.
- **Clear Glass**: más transparente; solo sobre fondos visualmente ricos.

### Capa funcional vs capa de contenido

| Recomendado (funcional) | Uso limitado (contenido) |
|---|---|
| Navegación flotante, barras, menús, selectores, controles, paneles flotantes, tooltips. | Tarjetas informativas, artículos, tablas, gráficos, secciones densas. |

Aplicar cristal a todas las tarjetas genera ruido y debilita la jerarquía. Una tarjeta
protagonista cristalina es una excepción deliberada.

### Opacidad visual orientativa

| Material | Opacidad |
|---|---|
| Superficie blanca de contenido | 92–98% |
| Cristal regular claro | 65–85% |
| Cristal clear | 30–60% |
| Cristal sobre fondo oscuro | 45–75% |
| Panel flotante muy transparente | 25–45% |

La legibilidad manda sobre la transparencia.

### Bordes, sombras, geometría

- Borde de ~1px blanco/gris muy tenue, reflejo más luminoso en algunas zonas, sin borde intenso uniforme.
- Sombras difusas, de baja opacidad y cortas; más profundidad en menús superpuestos, menos en superficies integradas.
- Radios: tarjetas Bento pequeñas 20–24px, grandes 26–32px, paneles protagonistas 32–40px, menús 22–30px, botones 14–22px, inputs 12–18px, cápsulas 999px.
- Principio de concentricidad: las esquinas interiores se relacionan con las del contenedor.

---

## 6. Bento Grid

Módulos de distintos tamaños con identidad común. No es una cuadrícula de tarjetas iguales.

- Cada tarjeta comunica una idea.
- Tamaños y proporciones distintos; mismo radio y espaciado.
- Alternar tarjetas visuales, editoriales, estadísticas y de puro texto.
- Algunas con degradado, otras totalmente neutras; no todas con sombra o cristal.

| Tipo | Proporción | Uso |
|---|---|---|
| Feature XL | 2:1 | Mensaje principal. |
| Landscape | 3:2 | Imagen + descripción. |
| Square | 1:1 | Concepto independiente. |
| Portrait | 2:3 | Estadísticas o contenido vertical. |
| Compact | Variable | Indicadores y acciones. |

Espaciado: 12–20px entre tarjetas; padding 20–24 (pequeña) y 28–40 (grande);
8–14px entre título y descripción; 80–140px entre secciones.

---

## 7. Tipografía

Una sola familia principal. SF Pro es la referencia (respetar licencia);
alternativas: **Inter (la usada en este repo)**, Plus Jakarta Sans, Geist, Manrope, Helvetica Neue.

| Nivel | Desktop | Peso |
|---|---|---|
| Hero headline | 72–112px | Bold |
| Section headline | 48–72px | Semibold/Bold |
| Card headline | 28–40px | Semibold |
| Subheadline | 22–28px | Regular/Medium |
| Body | 16–18px | Regular |
| Caption | 13–14px | Regular |
| Micro-label | 11–12px | Medium |

Titulares grandes sin efectos: nada de sombras de texto, contornos, degradados tipográficos excesivos ni glow.
Evitar mayúsculas, cursivas y condensadas en exceso. Ancho de lectura corto; legibilidad por encima de simetría.

---

## 8. Fondos y profundidad

Cuatro ambientes que se alternan para evitar monotonía:

- **A · Pure Light** (blanco/gris muy claro) → contenido y explicación.
- **B · Soft Gradient** (degradado + grano) → impacto y protagonistas.
- **C · Deep Dark** → contraste, secciones especiales, cambios de ritmo.
- **D · Glass Environment** (fondo rico) → donde el cristal tiene sentido.

Capas: 0 fondo · 1 contenido principal · 2 superficies secundarias · 3 controles flotantes · 4 elementos temporales.
La profundidad también se logra con contraste, transparencia y posición, no solo con sombras.

---

## 9. Motion

Principios: **Fluid**, **Elastic** (flexibilidad ligera), **Responsive**, **Atmospheric**.

| Animación | Duración |
|---|---|
| Hover | 150–220 ms |
| Focus | 100–180 ms |
| Apertura de menú | 250–400 ms |
| Cambio de tarjeta | 250–400 ms |
| Entrada de sección | 400–650 ms |
| Transición protagonista | 600–900 ms |
| Movimiento ambiental | 6–15 s |

Microinteracciones: botones que se expanden un poco, reflejos al pasar, bordes más luminosos,
tarjetas que se elevan pocos píxeles. Evitar rebotes, escalados grandes y flotación sin control.
Respetar `prefers-reduced-motion`. Los degradados derivan muy lento; el grano permanece estable.

---

## 10. Iconografía y decoración

Iconos lineales, formas reconocibles, grosor consistente, geometría limpia
(Lucide, Phosphor o Tabler como alternativas a SF Symbols).
Decoración mínima: puntos, divisores, indicadores, anillos, formas abstractas suaves, reflejos, etiquetas pequeñas.

---

## 11. Accesibilidad

Contraste legible sobre el material · transparencia sin comprometer lectura · navegación por teclado ·
focus visible · movimiento reducido respetado · objetivos táctiles cómodos · tamaños y pesos legibles ·
modo oscuro adaptado · sin desenfoques costosos.

---

## 12. Qué NO hacer

| Error | Por qué |
|---|---|
| Cristal en todas las tarjetas | Destruye la jerarquía. |
| Blur excesivo | Reduce legibilidad. |
| Degradados en todo | Elimina el contraste entre secciones. |
| Grano demasiado fuerte | Ruido visual. |
| Bordes blancos intensos | Apariencia artificial. |
| Sombras muy oscuras | Rompe la ligereza. |
| Radios exagerados | Parece plantilla genérica. |
| Demasiadas esferas 3D | Repetitivo. |
| Animaciones constantes | Fatiga y rendimiento. |
| Iconos de muchos estilos | Rompe la coherencia. |

---

## 13. Cómo se aplica en este repo

- **Tema**: `themes/apple/theme.css` define el contrato de tokens `--slide-*` de astro-slides.
- **Fondo base (decisión del taller, 2026-12-16)**: todas las slides llevan un degradado con grano muy suave de la misma familia para mantener cohesión visual; la intensidad sube solo en portadas, secciones y momentos protagonistas (`g-dreamy`, `g-warm`, `g-fresh`, `g-deep`). El principio del manual se mantiene: el degradado fuerte sigue siendo selectivo.
- **Clases de fondo**: `g-dreamy`, `g-warm`, `g-deep`, `g-fresh` (degradado + grano).
- **Materiales**: `glass` (cristal regular), `glass--clear` (cristal claro), `pill` (cápsula).
- **Estructura**: `bento` con modificadores de tamaño (`b-xl`, `b-wide`, `b-tall`).
- **Etiquetas**: `eyebrow` para el micro-label contextual.
- **Regla de contenido**: una slide = una idea; si la superficie es llamativa, el texto va sencillo.
- **Fuentes**: Inter Variable (todo) y JetBrains Mono (código y datos).

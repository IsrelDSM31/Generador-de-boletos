# Generador de Boletos para Conferencias

![Vista previa del generador de boletos](./preview.jpg)

## ¡Bienvenido! 👋

Gracias por revisar este proyecto de generador de boletos para conferencias. Este es un desafío de Frontend Mentor que he completado para mejorar mis habilidades de desarrollo web.

## El Desafío

El objetivo era construir un generador de boletos para conferencias que se vea lo más cerca posible del diseño proporcionado. Los usuarios deben poder:

- ✅ Completar el formulario con sus datos
- ✅ Recibir mensajes de validación de formularios
- ✅ Completar el formulario solo usando el teclado
- ✅ Tener entradas, sugerencias y mensajes de error anunciados en lectores de pantalla
- ✅ Ver el boleto de conferencia generado al enviar correctamente el formulario
- ✅ Ver el diseño óptimo según el tamaño de pantalla del dispositivo
- ✅ Ver estados de hover y focus en todos los elementos interactivos

## Características Implementadas

### 🎨 Diseño y UI/UX
- **Diseño responsive**: Optimizado para móvil (375px), tablet y desktop (1440px)
- **Paleta de colores**: Utiliza la paleta de colores especificada en el style guide
- **Tipografía**: Fuente Inconsolata con pesos 400, 500, 700, 800
- **Estados interactivos**: Hover, focus y active states para todos los elementos
- **Animaciones suaves**: Transiciones CSS para mejor experiencia de usuario

### 📝 Formulario y Validación
- **Validación en tiempo real**: Los campos se validan mientras el usuario escribe
- **Validación de avatar**: Verifica tipo de archivo (JPG/PNG) y tamaño máximo (500KB)
- **Validación de email**: Usa regex para verificar formato correcto
- **Validación de GitHub**: Acepta usuarios con o sin @
- **Mensajes de error claros**: Feedback visual y textual para errores

### ♿ Accesibilidad
- **Navegación por teclado**: Completa funcionalidad con Tab, Enter y Escape
- **Roles ARIA**: Implementados para lectores de pantalla
- **Anuncios automáticos**: Los lectores de pantalla anuncian cambios de estado
- **Focus management**: Manejo inteligente del foco entre secciones
- **Contraste adecuado**: Cumple con estándares WCAG

### 📱 Funcionalidades Avanzadas
- **Drag & Drop**: Subida de archivos por arrastre
- **Preview de imagen**: Vista previa del avatar seleccionado
- **Generación de ticket**: Ticket personalizado con datos del usuario
- **Navegación fluida**: Transición suave entre formulario y ticket

## Tecnologías Utilizadas

- **HTML5**: Estructura semántica y accesible
- **CSS3**: Variables CSS, Grid, Flexbox, animaciones
- **JavaScript ES6+**: Funcionalidad interactiva y validaciones
- **Responsive Design**: Mobile-first approach
- **Accesibilidad**: WCAG 2.1 AA compliance

## Estructura del Proyecto

```
conference-ticket-generator/
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos CSS completos
├── script.js           # Funcionalidad JavaScript
├── assets/
│   ├── images/         # Imágenes y iconos
│   └── fonts/          # Fuentes locales
├── design/             # Diseños de referencia
└── README.md           # Documentación
```

## Cómo Usar

1. **Clona el repositorio**:
   ```bash
   git clone [url-del-repositorio]
   ```

2. **Abre el proyecto**:
   - Abre `index.html` en tu navegador
   - O usa un servidor local para desarrollo

3. **Completa el formulario**:
   - Sube una imagen de avatar (JPG/PNG, max 500KB)
   - Completa tu nombre completo
   - Ingresa tu email válido
   - Agrega tu usuario de GitHub

4. **Genera tu boleto**:
   - Haz clic en "Generar Mi Boleto"
   - ¡Tu boleto personalizado aparecerá!

## Características de Accesibilidad

### Navegación por Teclado
- **Tab**: Navegar entre elementos
- **Enter**: Activar botones y campos
- **Escape**: Cancelar acciones

### Lectores de Pantalla
- Anuncios automáticos de errores
- Descripción de campos y estados
- Navegación por landmarks

### Estados de Focus
- Indicadores visuales claros
- Contraste adecuado
- Outline visible

## Validaciones Implementadas

### Avatar
- ✅ Tipo de archivo: JPG o PNG
- ✅ Tamaño máximo: 500KB
- ✅ Preview visual
- ✅ Opción de cambiar imagen

### Nombre Completo
- ✅ Campo requerido
- ✅ Mínimo 2 caracteres
- ✅ Validación en tiempo real

### Email
- ✅ Formato válido
- ✅ Campo requerido
- ✅ Regex validation

### GitHub Username
- ✅ Formato válido
- ✅ Acepta @ opcional
- ✅ Campo requerido

## Responsive Design

### Breakpoints
- **Mobile**: 375px y menor
- **Tablet**: 376px - 768px
- **Desktop**: 769px y mayor

### Adaptaciones
- Layout flexible
- Tipografía escalable
- Imágenes optimizadas
- Navegación adaptativa

## Aprendizajes y Desafíos

### Lo que aprendí:
- **Accesibilidad avanzada**: Implementación completa de ARIA y navegación por teclado
- **Validación robusta**: Manejo de errores y feedback en tiempo real
- **Drag & Drop**: API moderna para subida de archivos
- **CSS Grid avanzado**: Layouts complejos y responsive

### Desafíos superados:
- **Manejo de archivos**: Validación y preview de imágenes
- **Estados de formulario**: Transiciones suaves entre validaciones
- **Accesibilidad**: Cumplimiento completo de estándares WCAG
- **Responsive**: Adaptación perfecta a todos los dispositivos

## Mejoras Futuras

- [ ] Integración con backend para guardar tickets
- [ ] Generación de PDF del boleto
- [ ] Compartir en redes sociales
- [ ] Temas personalizables
- [ ] Animaciones más avanzadas
- [ ] PWA capabilities

## Créditos

- **Diseño**: [Frontend Mentor](https://www.frontendmentor.io)
- **Desarrollo**: [Tu Nombre]
- **Fuentes**: [Google Fonts - Inconsolata](https://fonts.google.com/specimen/Inconsolata)

## Enlaces

- [Demo en vivo](#)
- [Repositorio en GitHub](#)
- [Desafío original](https://www.frontendmentor.io/challenges/conference-ticket-generator)

---

¡Gracias por revisar mi proyecto! Si tienes alguna pregunta o sugerencia, no dudes en contactarme. 🚀

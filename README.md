# 🏥 Veterinaria ATE - Sistema de Gestión

[![Angular](https://img.shields.io/badge/Angular-19-red.svg)](https://angular.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue.svg)](https://www.typescriptlang.org/)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-purple.svg)](https://getbootstrap.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> Aplicación web completa para la gestión integral de la Clínica Veterinaria ATE, desarrollada con Angular 19 y TypeScript.

![Dashboard Preview](https://via.placeholder.com/800x400/0d6efd/ffffff?text=Veterinaria+ATE+-+Sistema+de+Gestion)

---

## 🎯 Características Principales

### 📋 Gestión de Mascotas
- ✅ Registro completo de mascotas con validaciones
- ✅ Lista con búsqueda y filtros en tiempo real
- ✅ Vista detallada con toda la información
- ✅ Registro integrado de dueños

### 📅 Sistema de Citas
- ✅ Calendario interactivo mensual
- ✅ Verificación automática de disponibilidad
- ✅ 6 tipos de citas: consulta, vacunación, cirugía, revisión, emergencia, estética
- ✅ Gestión de estados: programada, confirmada, en progreso, completada, cancelada

### 📊 Historial Médico
- ✅ Registro detallado de cada visita
- ✅ Diagnósticos, tratamientos y prescripciones
- ✅ Seguimiento de peso y temperatura
- ✅ Visualización en línea de tiempo

### 📈 Dashboard Inteligente
- ✅ Estadísticas en tiempo real
- ✅ Citas del día y de la semana
- ✅ Acciones rápidas
- ✅ Notificaciones de citas próximas

---

## 🚀 Tecnologías Utilizadas

- **Framework:** Angular 19 (Standalone Components)
- **Lenguaje:** TypeScript 5.9
- **UI/UX:** Bootstrap 5.3 + Bootstrap Icons
- **Estado:** RxJS BehaviorSubject
- **Formularios:** Reactive Forms con validaciones
- **Routing:** Angular Router con Lazy Loading
- **Arquitectura:** Modular y escalable

---

## 📦 Instalación

### Requisitos Previos
- Node.js v18 o superior
- npm v9 o superior
- Angular CLI v19 o superior

### Pasos de Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/TU_USUARIO/veterinaria-ate.git
cd veterinaria-ate

# 2. Instalar dependencias
npm install

# 3. Ejecutar en modo desarrollo
npm start
# o
ng serve

# 4. Abrir en el navegador
# http://localhost:4200
```

### Compilar para Producción

```bash
npm run build
# Los archivos compilados estarán en dist/
```

---

## 👥 Usuarios de Prueba

### Personal Veterinario:
```
📧 dra.gonzalez@vetclinic.com (Veterinaria + Admin)
📧 dr.ramirez@vetclinic.com (Veterinario)
📧 ana.lopez@vetclinic.com (Enfermera)
```

### Clientes:
```
📧 juan.perez@gmail.com (2 mascotas)
📧 laura.martinez@gmail.com (2 mascotas)
📧 pedro.sanchez@gmail.com (1 mascota)
```

> **Nota:** El sistema usa mock data. No se requiere contraseña para el login.

---

## 🏗️ Arquitectura del Proyecto

```
src/app/
├── interfaces/              # Interfaces TypeScript
│   ├── pet.interface.ts
│   ├── owner.interface.ts
│   ├── appointment.interface.ts
│   └── medical-history.interface.ts
│
├── core/
│   ├── services/           # Servicios de negocio
│   │   ├── pets.service.ts
│   │   ├── owners.service.ts
│   │   ├── appointments.service.ts
│   │   └── medical-history.service.ts
│   └── guards/             # Guards de seguridad
│
├── shared/
│   ├── pipes/              # 6 Pipes personalizados
│   └── directives/         # 3 Directivas personalizadas
│
└── modules/
    └── inner/pages/        # Componentes principales
        ├── dashboard/
        ├── pets/
        ├── appointments/
        └── medical-history/
```

---

## 🎨 Características Avanzadas

### Pipes Personalizados (6)
- `AppointmentStatusPipe` - Traduce estados al español
- `AppointmentTypePipe` - Traduce tipos de citas
- `PetAgePipe` - Calcula edad en años y meses
- `PetTypePipe` - Traduce tipos de animales
- `RelativeDatePipe` - Fechas relativas (Hoy, Mañana)
- `StatusBadgePipe` - Clases CSS por estado

### Directivas Personalizadas (3)
- `HighlightUpcomingDirective` - Resalta citas próximas
- `RoleAccessDirective` - Control de acceso por roles
- `AutoFocusDirective` - Enfoque automático

### Validaciones ReactiveFormsanno
- ✅ Validación en tiempo real
- ✅ Mensajes de error específicos
- ✅ Feedback visual inmediato
- ✅ Campos obligatorios, emails, números

---

## 📱 Diseño Responsive

La aplicación está completamente optimizada para:
- 📱 Smartphones (iOS & Android)
- 📱 Tablets
- 💻 Desktop

Desarrollada con enfoque **Mobile First** usando Bootstrap 5.

---

## 🔐 Sistema de Roles

### Roles Disponibles:
- **admin** - Acceso completo al sistema
- **vet-staff** - Personal veterinario
- **client** - Clientes con mascotas

### Permisos:
- Los clientes pueden ver sus mascotas y agendar citas
- El personal puede registrar mascotas y gestionar todas las citas
- Los administradores tienen acceso completo

---

## 📊 Datos de Ejemplo

El sistema incluye datos de prueba:
- 📊 5 mascotas registradas
- 👥 3 dueños
- 📅 5 citas programadas
- 📋 4 registros médicos
- 👤 11 usuarios

---

## 🛠️ Scripts Disponibles

```bash
# Desarrollo
npm start                 # Inicia servidor de desarrollo
npm run watch            # Build con watch mode

# Producción
npm run build            # Compilar para producción

# Testing
npm test                 # Ejecutar tests

# SSR (Server Side Rendering)
npm run serve:ssr        # Servidor SSR
```

---

## 📚 Documentación Completa

Para más detalles técnicos, consulta:
- [VETERINARY_CLINIC.md](./VETERINARY_CLINIC.md) - Documentación completa del sistema

---

## 🤝 Contribuir

Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📝 Mejoras Futuras

- [ ] Integración con backend real (REST API)
- [ ] Autenticación JWT
- [ ] Sistema de notificaciones push
- [ ] Generación de reportes en PDF
- [ ] Upload de fotos de mascotas
- [ ] Chat veterinario-cliente
- [ ] Pasarela de pagos
- [ ] Multi-idioma (i18n)
- [ ] Tests unitarios y E2E
- [ ] PWA (Progressive Web App)

---

## 👨‍💻 Autor

**Veterinaria ATE - Sistema de Gestión**

Desarrollado con ❤️ usando Angular 19

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

---

## 🌟 ¿Te gustó el proyecto?

Si este proyecto te fue útil, considera darle una ⭐ en GitHub!

---

## 📞 Soporte

¿Tienes preguntas o sugerencias? Abre un [issue](https://github.com/TU_USUARIO/veterinaria-ate/issues) en GitHub.

---

<div align="center">

**[⬆ Volver arriba](#-veterinaria-ate---sistema-de-gestión)**

Made with ❤️ and Angular 19 | Veterinaria ATE © 2025

</div>

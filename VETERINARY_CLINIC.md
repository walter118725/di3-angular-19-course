# Sistema de Gestión de Clínica Veterinaria

## Descripción del Proyecto

Aplicación web completa desarrollada en **Angular 19** para la gestión integral de una clínica veterinaria. El sistema digitaliza el proceso de atención veterinaria, permitiendo registrar mascotas, agendar citas y mantener un historial médico completo.

## Características Principales

### 1. Gestión de Mascotas
- **Registro de Mascotas**: Formulario completo con validaciones ReactiveFormsanno
  - Información básica: nombre, tipo, raza, género, fecha de nacimiento
  - Datos adicionales: color, peso, número de microchip
  - Asociación con dueños
- **Lista de Mascotas**: Tabla interactiva con búsqueda y filtros
- **Detalle de Mascota**: Vista completa con información del animal y su historial

### 2. Gestión de Citas
- **Calendario Interactivo**: Vista mensual de todas las citas programadas
- **Agendar Citas**: Formulario con validaciones y verificación de disponibilidad
- **Estados de Citas**:
  - Programada
  - Confirmada
  - En Progreso
  - Completada
  - Cancelada
  - No Asistió
- **Tipos de Citas**: Consulta, Vacunación, Cirugía, Revisión, Emergencia, Estética

### 3. Historial Médico
- **Registro Completo**: Cada visita queda documentada
- **Información Detallada**:
  - Diagnóstico
  - Tratamiento
  - Prescripciones
  - Peso y temperatura
  - Notas adicionales
  - Fecha de próxima visita
- **Línea de Tiempo**: Visualización cronológica del historial

### 4. Dashboard
- **Estadísticas en Tiempo Real**:
  - Citas del día
  - Citas de la semana
  - Mascotas activas
  - Citas pendientes
- **Acciones Rápidas**: Enlaces directos a funciones principales
- **Vista de Citas Próximas**: Lista de las próximas citas programadas

## Arquitectura Técnica

### Stack Tecnológico
- **Framework**: Angular 19
- **Lenguaje**: TypeScript
- **Estilos**: Bootstrap 5.3 + Bootstrap Icons
- **Estado**: RxJS BehaviorSubject
- **Formularios**: ReactiveForms con validaciones
- **Rutas**: Angular Router con Lazy Loading

### Estructura del Proyecto

```
src/app/
├── interfaces/           # Definiciones TypeScript
│   ├── pet.interface.ts
│   ├── owner.interface.ts
│   ├── appointment.interface.ts
│   └── medical-history.interface.ts
│
├── core/
│   ├── services/        # Servicios de gestión de datos
│   │   ├── pets.service.ts
│   │   ├── owners.service.ts
│   │   ├── appointments.service.ts
│   │   └── medical-history.service.ts
│   └── guards/          # Guards de autenticación y roles
│
├── shared/
│   ├── pipes/           # Pipes personalizados
│   │   ├── appointment-status.pipe.ts
│   │   ├── appointment-type.pipe.ts
│   │   ├── pet-age.pipe.ts
│   │   ├── pet-type.pipe.ts
│   │   ├── relative-date.pipe.ts
│   │   └── status-badge.pipe.ts
│   │
│   └── directivas/      # Directivas personalizadas
│       ├── highlight-upcoming.directive.ts
│       ├── role-access.directive.ts
│       └── auto-focus.directive.ts
│
├── modules/
│   └── inner/pages/     # Componentes principales
│       ├── dashboard/
│       ├── pets/
│       │   ├── pets-list.ts
│       │   ├── pet-register.ts
│       │   └── pet-detail.ts
│       ├── appointments/
│       │   ├── appointments-calendar.ts
│       │   └── appointment-new.ts
│       └── medical-history/
│           └── medical-history.ts
│
└── auth/                # Sistema de autenticación
```

## Implementaciones Avanzadas

### 1. Pipes Personalizados
- **AppointmentStatusPipe**: Traduce estados de citas al español
- **AppointmentTypePipe**: Traduce tipos de citas
- **PetAgePipe**: Calcula edad de mascotas (años y meses)
- **PetTypePipe**: Traduce tipos de mascotas
- **RelativeDatePipe**: Muestra fechas relativas (Hoy, Mañana, etc.)
- **StatusBadgePipe**: Retorna clases CSS según el estado

### 2. Directivas Personalizadas
- **HighlightUpcomingDirective**: Resalta citas próximas con colores:
  - Rojo: Citas de hoy
  - Naranja: Citas de mañana
  - Azul: Citas dentro de 3 días
- **RoleAccessDirective**: Control de acceso basado en roles
- **AutoFocusDirective**: Enfoque automático en campos de formulario

### 3. Validaciones ReactiveFormsanno
Todos los formularios implementan validaciones completas:
- **Campos requeridos**: Validators.required
- **Email**: Validators.email
- **Números mínimos**: Validators.min()
- **Validaciones personalizadas**: Feedback visual en tiempo real
- **Mensajes de error**: Específicos para cada tipo de validación

### 4. Sistema de Roles y Permisos

#### Roles Disponibles:
- **admin**: Acceso completo
- **vet-staff**: Personal veterinario (puede registrar mascotas y gestionar citas)
- **client**: Clientes (pueden ver sus mascotas y agendar citas)

#### Usuarios de Ejemplo:
```typescript
// Personal Veterinario
dra.gonzalez@vetclinic.com  // Veterinaria y Admin
dr.ramirez@vetclinic.com    // Veterinario
ana.lopez@vetclinic.com     // Enfermera

// Clientes
juan.perez@gmail.com
laura.martinez@gmail.com
pedro.sanchez@gmail.com
```

## Características de UX/UI

### Diseño Responsive
- **Mobile First**: Optimizado para dispositivos móviles
- **Bootstrap Grid**: Sistema de columnas adaptativo
- **Navegación Responsive**: Menú colapsable en móviles
- **Cards y Componentes**: Adaptados a todos los tamaños de pantalla

### Feedback Visual
- **Loading Spinners**: Indicadores durante carga de datos
- **Estados Vacíos**: Mensajes cuando no hay datos
- **Notificaciones**: Feedback de acciones del usuario
- **Validaciones en Vivo**: Retroalimentación inmediata en formularios

### Accesibilidad
- **Iconos Bootstrap Icons**: Mejora la comprensión visual
- **Etiquetas Semánticas**: HTML semántico
- **Contraste de Colores**: Cumple estándares WCAG
- **Navegación por Teclado**: Soporte completo

## Flujo de Trabajo Principal

### 1. Para Personal Veterinario
1. **Login** con credenciales de staff
2. **Ver Dashboard** con resumen del día
3. **Registrar Nueva Mascota** (si es necesario)
4. **Agendar Cita** para una mascota
5. **Consultar Historial** antes de la cita
6. **Actualizar Estado** de la cita durante el día

### 2. Para Clientes
1. **Login** con credenciales de cliente
2. **Ver sus Mascotas** registradas
3. **Agendar Cita** para sus mascotas
4. **Consultar Historial** de sus mascotas
5. **Ver Próximas Citas** en el dashboard

## Instalación y Ejecución

### Requisitos Previos
- Node.js (v18 o superior)
- npm (v9 o superior)
- Angular CLI (v19 o superior)

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd di3-angular-19-course
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en modo desarrollo**
```bash
npm start
# o
ng serve
```

4. **Compilar para producción**
```bash
npm run build
# o
ng build
```

5. **Acceder a la aplicación**
```
http://localhost:4200
```

## Datos de Prueba

El sistema incluye datos de ejemplo (mock data) en `backend.ts`:
- 3 dueños con información completa
- 5 mascotas de diferentes tipos
- 5 citas programadas
- 4 registros de historial médico
- 6 usuarios (3 staff + 3 clientes)

## Estructura de Datos

### Pet (Mascota)
```typescript
interface Pet {
  id: string;
  name: string;
  type: 'dog' | 'cat' | 'bird' | 'rabbit' | 'hamster' | 'other';
  breed: string;
  gender: 'male' | 'female';
  birthDate: Date;
  color: string;
  weight: number;
  ownerId: string;
  microchipNumber?: string;
  photo?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### Appointment (Cita)
```typescript
interface Appointment {
  id: string;
  petId: string;
  ownerId: string;
  vetStaffId?: string;
  appointmentDate: Date;
  appointmentTime: string;
  type: 'consultation' | 'vaccination' | 'surgery' | 'checkup' | 'emergency' | 'grooming';
  status: 'scheduled' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';
  reason: string;
  notes?: string;
  duration: number;
  createdAt: Date;
  updatedAt: Date;
}
```

### MedicalHistory (Historial Médico)
```typescript
interface MedicalHistory {
  id: string;
  petId: string;
  appointmentId?: string;
  vetStaffId: string;
  date: Date;
  type: 'consultation' | 'vaccination' | 'surgery' | 'treatment' | 'diagnosis' | 'prescription';
  diagnosis: string;
  treatment: string;
  prescription?: string;
  notes?: string;
  weight?: number;
  temperature?: number;
  nextVisitDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

## Mejores Prácticas Implementadas

### TypeScript
- ✅ Interfaces bien definidas para todos los modelos
- ✅ Tipos estrictos en servicios y componentes
- ✅ Enums para valores predefinidos
- ✅ Generics en funciones reutilizables

### Angular
- ✅ Standalone Components (Angular 19)
- ✅ Lazy Loading de módulos
- ✅ OnPush Change Detection (donde aplica)
- ✅ RxJS para manejo asíncrono
- ✅ Dependency Injection
- ✅ Guards para protección de rutas

### Código Limpio
- ✅ Separación de responsabilidades
- ✅ Componentes pequeños y enfocados
- ✅ Servicios reutilizables
- ✅ Nombres descriptivos
- ✅ Comentarios donde es necesario

## Futuras Mejoras Sugeridas

1. **Backend Real**: Integrar con API REST
2. **Autenticación JWT**: Sistema de tokens
3. **Notificaciones**: Recordatorios de citas
4. **Reportes**: Generación de PDF con historial
5. **Imágenes**: Upload de fotos de mascotas
6. **Chat**: Comunicación cliente-veterinario
7. **Pagos**: Integración de pasarela de pagos
8. **Multi-idioma**: i18n para internacionalización
9. **Tests**: Unit tests y E2E tests completos
10. **PWA**: Convertir en Progressive Web App

## Conclusión

Esta aplicación demuestra la implementación completa de un sistema CRUD moderno usando Angular 19 y TypeScript, con énfasis en:
- ✅ Arquitectura modular y escalable
- ✅ Buenas prácticas de desarrollo
- ✅ UX/UI intuitiva y responsive
- ✅ Código mantenible y documentado
- ✅ Implementación de pipes y directivas personalizadas
- ✅ Validaciones robustas con ReactiveFormsanno
- ✅ Sistema de roles y permisos

---

**Desarrollado con ❤️ usando Angular 19**

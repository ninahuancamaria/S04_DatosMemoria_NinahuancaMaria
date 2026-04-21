# PetManager — CRUD Angular

Aplicación CRUD de mascotas desarrollada con **Angular 17**.  
Demuestra el uso de las directivas fundamentales: `*ngFor`, `*ngIf` y `[(ngModel)]`.

---

## Estructura del proyecto

```
mascotas-app/
├── src/
│   ├── app/
│   │   ├── mascota.model.ts       ← Interface Mascota (id, nombre, especie, edad)
│   │   ├── app.component.ts       ← Lógica CRUD en memoria
│   │   ├── app.component.html     ← Template con directivas Angular
│   │   ├── app.component.css      ← Estilos del componente
│   │   └── app.module.ts          ← Módulo raíz (importa FormsModule)
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
└── tsconfig.json
```

---

##  Instalación y ejecución

### Requisitos previos
- Node.js ≥ 18.x  
- npm ≥ 9.x  
- Angular CLI instalado globalmente

```bash
npm install -g @angular/cli
```

### Pasos

```bash
# 1. Entrar a la carpeta del proyecto
cd mascotas-app

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
ng serve

# 4. Abrir en el navegador
# http://localhost:4200
```

---

## Directivas Angular utilizadas

| Directiva | Descripción | Dónde se usa |
|-----------|-------------|--------------|
| `*ngFor` | Itera arreglos y renderiza elementos | Tabla de mascotas, select de especies |
| `*ngIf` | Muestra/oculta elementos condicionalmente | Modal, toast, estado vacío, vista previa |
| `[(ngModel)]` | Enlace bidireccional de datos | Inputs del formulario y búsqueda |
| `[ngClass]` | Aplica clases CSS dinámicamente | Filas alternadas en la tabla |

---

## Funcionalidades CRUD

- **Crear** → botón "Nueva Mascota" abre modal con formulario
- **Leer** → tabla con todas las mascotas + buscador en tiempo real
- **Actualizar** → botón "Editar" precarga datos en el formulario
- **Eliminar** → botón "Eliminar" con confirmación del navegador

---

## Conceptos aplicados

- Binding de datos con `[(ngModel)]` (Two-Way Data Binding)  
- Renderizado condicional con `*ngIf` y `ng-template` (`#sinResultados`)  
- Renderizado de listas con `*ngFor` (incluyendo `let i = index`)  
- `FormsModule` importado en `AppModule` para habilitar `ngModel`  
- CRUD completamente **en memoria** (sin backend ni base de datos)  
- Datos de ejemplo precargados al iniciar la aplicación  

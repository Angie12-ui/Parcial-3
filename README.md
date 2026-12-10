# 🎵 Caliventas — Venta de boletas para conciertos

Desarrollo web para gestionar la venta de boletas de conciertos (Caso de estudio B).

## Funcionalidades
- **Login** con usuario `Operario` y contraseña `Caliventas`; si son correctos abre automáticamente la ventana principal.
- **Pestaña Eventos:** carrusel con 3 conciertos próximos.
- **Pestaña Compra de boletas:** formulario (primer nombre, primer apellido, cédula, evento, cantidad), límite de **3 boletas por cédula**, lista de método de pago (débito, crédito, punto físico) y área con el resumen de la compra.
- **Pestaña Cerrar sesión:** vuelve al login.

## Tecnologías
HTML5 · CSS3 · JavaScript · Node.js + Express · Jest + Supertest (pruebas)

## Arquitectura (separación de responsabilidades)
```
caliventas/
├── public/                 → FRONTEND (lo que ve el navegador)
│   ├── index.html          → HTML: ventana de login
│   ├── app.html            → HTML: ventana principal con 3 pestañas
│   ├── css/styles.css      → CSS: estilos
│   ├── js/login.js         → JS: lógica del login
│   ├── js/app.js           → JS: pestañas, carrusel, compra, cerrar sesión
│   └── img/                → imágenes del carrusel
├── server/                 → BACKEND (Node.js)
│   ├── server.js           → arranca el servidor (puerto 3000)
│   ├── app.js              → configura Express y las rutas
│   ├── routes/             → endpoints de la API
│   ├── services/           → lógica de negocio (login, compras)
│   ├── data/eventos.js     → catálogo de conciertos
│   └── config/             → credenciales
├── test/                   → PRUEBAS automáticas (Jest)
└── docs/REQUERIMIENTOS.md  → requerimientos funcionales, no funcionales, de dominio y de interfaz
```

## Cómo ejecutar
Requisito: [Node.js](https://nodejs.org) 18 o superior.

```bash
npm install      # instala dependencias
npm start        # abre http://localhost:3000
npm test         # ejecuta las pruebas automáticas
```

## API
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/api/login` | Valida usuario y contraseña |
| GET | `/api/eventos` | Lista de conciertos |
| GET | `/api/cedula/:cedula` | Boletas compradas y disponibles por cédula |
| POST | `/api/compras` | Registra una compra |
| GET | `/api/compras` | Historial de compras |

## Pruebas
- `test/login.api.test.js` → prueba el login contra el servidor (200 / 401 / 400).
- `test/login.ui.test.js` → simula el navegador y prueba que con datos correctos se abre la segunda ventana.
- `test/authService.test.js` → prueba unitaria de la validación.
- `test/compras.test.js` → prueba la regla de 3 boletas por cédula.

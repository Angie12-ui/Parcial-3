# Especificación de requerimientos — Caliventas

Sistema web para gestionar la venta de boletas de conciertos (Caso de estudio B).

---

## 1. Requerimientos funcionales (RF)
Describen **qué hace** el sistema.

| ID | Nombre | Descripción | Prioridad |
|----|--------|-------------|-----------|
| RF-01 | Iniciar sesión | El sistema debe permitir el ingreso con el usuario **Operario** y la contraseña **Caliventas**. | Alta |
| RF-02 | Acceso automático | Si las credenciales son correctas, el sistema debe desplegar automáticamente la ventana principal. | Alta |
| RF-03 | Rechazo de credenciales | Si las credenciales son incorrectas o están vacías, el sistema debe mostrar un mensaje de error y no permitir el ingreso. | Alta |
| RF-04 | Ver eventos | La pestaña **Eventos** debe mostrar un carrusel con mínimo 3 conciertos de fechas próximas (nombre, fecha, lugar y precio). | Alta |
| RF-05 | Registrar cliente | La pestaña de compra debe permitir registrar primer nombre, primer apellido y cédula del cliente. | Alta |
| RF-06 | Seleccionar evento | El cliente debe poder seleccionar el evento de una lista. | Alta |
| RF-07 | Indicar cantidad | El cliente debe indicar cuántas boletas desea comprar (1 a 3). | Alta |
| RF-08 | Límite por cédula | El sistema no debe permitir que una cédula acumule más de 3 boletas. | Alta |
| RF-09 | Método de pago | Al terminar el registro se debe habilitar una lista con: tarjeta débito, tarjeta de crédito o punto de venta físico. | Alta |
| RF-10 | Área de compra | La información de la compra confirmada debe mostrarse en un área de resumen. | Media |
| RF-11 | Historial | El sistema debe listar las compras registradas en la sesión. | Baja |
| RF-12 | Cerrar sesión | La pestaña **Cerrar sesión** debe terminar la sesión y redirigir al login. | Alta |

## 2. Requerimientos no funcionales (RNF)
Describen **cómo** debe comportarse el sistema (calidad).

| ID | Atributo | Descripción |
|----|----------|-------------|
| RNF-01 | Arquitectura | El código debe separar responsabilidades: HTML (estructura), CSS (estilo), JS (comportamiento del cliente), Node (servidor/lógica) y Test (pruebas). |
| RNF-02 | Pruebas | El login debe contar con pruebas automáticas ejecutables con `npm test`. |
| RNF-03 | Seguridad | La validación de credenciales debe hacerse en el servidor, no solo en el navegador. La ventana principal no debe abrirse sin sesión activa. |
| RNF-04 | Rendimiento | Cada respuesta del servidor debe tardar menos de 2 segundos en condiciones normales. |
| RNF-05 | Usabilidad | Los mensajes de error deben ser claros y en español. |
| RNF-06 | Compatibilidad | Debe funcionar en las versiones actuales de Chrome, Edge y Firefox. |
| RNF-07 | Adaptabilidad | La interfaz debe verse correctamente en pantallas de escritorio y móviles (diseño responsivo). |
| RNF-08 | Mantenibilidad | El código debe estar versionado en GitHub. |

## 3. Requerimientos de dominio (RD)
Reglas propias del negocio de venta de boletas.

| ID | Descripción |
|----|-------------|
| RD-01 | Por política interna de la organización, cada cédula registrada puede comprar **máximo 3 boletas**. |
| RD-02 | Solo se venden boletas para conciertos con **fecha próxima** (futura). |
| RD-03 | Los medios de pago aceptados son únicamente: **tarjeta débito, tarjeta de crédito y punto de venta físico**. |
| RD-04 | El cliente se identifica con su **cédula** (6 a 10 dígitos), primer nombre y primer apellido. |
| RD-05 | El total de la compra = cantidad de boletas × precio del evento (en pesos colombianos). |
| RD-06 | Solo el usuario **Operario** está autorizado para gestionar ventas. |

## 4. Requerimientos de interfaz (RI)
Cómo se ve y cómo interactúa el usuario.

| ID | Descripción |
|----|-------------|
| RI-01 | La ventana de login debe tener campo de usuario, campo de contraseña (oculta) y botón **Ingresar**. |
| RI-02 | La ventana principal debe tener 3 pestañas en la parte superior: **Eventos**, **Compra de boletas** y **Cerrar sesión**. |
| RI-03 | La pestaña activa debe resaltarse visualmente. |
| RI-04 | El carrusel debe tener botones anterior/siguiente, indicadores (puntos) y avance automático cada 4 segundos. |
| RI-05 | La lista de métodos de pago debe permanecer deshabilitada hasta que se registren los datos del cliente. |
| RI-06 | El resumen de la compra debe aparecer en un área de texto de solo lectura. |
| RI-07 | Los mensajes de error se muestran en rojo y los de éxito en verde. |

---

## Trazabilidad requerimiento → código

| Requerimiento | Archivo(s) |
|---------------|-----------|
| RF-01, RF-02, RF-03 | `public/index.html`, `public/js/login.js`, `server/services/authService.js`, `server/routes/authRoutes.js` |
| RF-04 | `public/app.html` (panelEventos), `public/js/app.js` (carrusel), `server/data/eventos.js` |
| RF-05 a RF-11, RD-01 a RD-05 | `public/js/app.js`, `server/services/comprasService.js`, `server/routes/comprasRoutes.js` |
| RF-12 | `public/js/app.js` (tabCerrar) |
| RNF-02 | `test/login.api.test.js`, `test/login.ui.test.js`, `test/authService.test.js` |

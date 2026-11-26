# Manual de Usuario — Plataforma E-Commerce GamerStore
**Versión:** 1.0  
**Asignatura:** Desarrollo Fullstack II (DSY1104)

---

## 1. Introducción
**GamerStore** es una aplicación web de comercio electrónico especializada en hardware y periféricos gamer. Este manual describe las funcionalidades disponibles según el perfil de acceso del usuario: **Visitante**, **Cliente Registrado** y **Administrador**.

---

## 2. Acceso al Sistema y Perfiles de Prueba

Para acceder a la plataforma, abra su navegador web e ingrese a la URL del frontend (`http://localhost:5173`).

### Credenciales de Prueba Precargadas:
* **Perfil Administrador:**
  * **Correo:** `admin@gamerstore.com`
  * **Contraseña:** `admin123`
* **Perfil Cliente:**
  * **Correo:** `user@gamerstore.com`
  * **Contraseña:** `user123`

---

## 3. Guía para Visitantes (Sin iniciar sesión)

Cualquier usuario que ingrese a la plataforma puede explorar la tienda sin necesidad de crear una cuenta:

1. **Página de Inicio (`/`):** Muestra el banner principal, productos destacados y accesos directos al catálogo[cite: 14].
2. **Catálogo de Productos (`/catalog`):** Permite visualizar todos los productos disponibles con su imagen, categoría, precio y stock, además de filtrar por categoría o buscar por nombre[cite: 14].
3. **Detalle de Producto (`/product/:id`):** Al hacer clic en un producto, se despliega su descripción completa y la opción de añadirlo al carrito[cite: 14].


## 4. Guía para Clientes Registrados (`ROLE_USER`)

### 4.1. Registro e Inicio de Sesión
1. Haga clic en **Registrarse** (`/register`) en la barra de navegación superior e ingrese su nombre, correo electrónico y contraseña[cite: 14]. El sistema creará su cuenta e iniciará sesión automáticamente[cite: 14, 15].
2. Si ya posee una cuenta, seleccione **Iniciar Sesión** (`/login`) e ingrese sus credenciales[cite: 14].


### 4.2. Carrito de Compras y Checkout
1. Desde el catálogo o el detalle de un producto, presione el botón **Agregar al carrito**[cite: 14].
2. Ingrese al **Carrito** (`/cart`) desde el ícono superior para revisar los ítems seleccionados, modificar cantidades o eliminar productos[cite: 14].
3. Presione **Ir a Pagar / Checkout** (`/checkout`) y confirme su compra[cite: 14]. *(Nota: Si no ha iniciado sesión, el sistema le solicitará autenticarse antes de finalizar)*[cite: 14].


### 4.3. Historial de Compras en Perfil
1. Haga clic en su nombre de usuario o en **Perfil** (`/profile`) en la barra superior[cite: 14].
2. En la sección **Mis Órdenes**, podrá visualizar todas las compras realizadas, la fecha, el desglose de productos adquiridos y el monto total pagado[cite: 14].

## 5. Guía para Administradores (`ROLE_ADMIN`)

Los usuarios con rol de administrador visualizan el enlace **Admin** (`/admin`) en la barra de navegación superior[cite: 14].

### Gestión de Catálogo (CRUD de Productos)
1. **Crear Producto:** Complete el formulario superior en el Panel de Administración ingresando Título, Descripción, Precio, Categoría, Stock y URL de imagen, y presione **Guardar / Crear**[cite: 14].
2. **Editar Producto:** En el listado de productos del panel, haga clic en **Editar** junto al artículo deseado, modifique los campos necesarios y guarde los cambios[cite: 14].
3. **Eliminar Producto:** Presione el botón **Eliminar** en la fila del producto que desea retirar del catálogo[cite: 14].

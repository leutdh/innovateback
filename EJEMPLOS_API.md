# 📘 EJEMPLOS DE USO DE LA API

## 🎯 PRODUCTOS - Controlador Actualizado

El controlador de productos ha sido completamente reescrito para usar la nueva arquitectura EAV.

---

## 📝 CREAR PRODUCTO

### Endpoint
```
POST /productos
Content-Type: multipart/form-data (si incluye imágenes)
Content-Type: application/json (sin imágenes)
```

### Campos Requeridos
- `codigo` (string, unique)
- `nombre_product` (string)
- `id_tipo` (integer) - ID del tipo de producto

### Campos Opcionales
- `id_categoria` (integer)
- `id_marca` (integer)
- `modelo` (string)
- `descripcion` (text)
- `descripcion_corta` (string max 500)
- `precio_pesos` (float)
- `precio_usd` (float)
- `precio_pesos_boolean` (boolean)
- `precio_usd_boolean` (boolean)
- `oferta_boolean` (boolean)
- `descuento_porcentaje` (integer 0-100)
- `precio_original_pesos` (float)
- `precio_original_usd` (float)
- `stock_cantidad` (integer)
- `stock_minimo` (integer, default: 5)
- `permitir_venta_sin_stock` (boolean)
- `condicion` (enum: 'nuevo', 'usado', 'reacondicionado')
- `garantia_meses` (integer)
- `destacado` (boolean)
- `atributos` (array de objetos)
- `variantes` (array de objetos)

---

## 📱 EJEMPLO 1: Crear Smartphone Simple

```json
POST /productos

{
  "codigo": "IP15PRO-256-BLK",
  "nombre_product": "iPhone 15 Pro",
  "modelo": "iPhone 15 Pro",
  "id_tipo": 1,
  "id_marca": 1,
  "id_categoria": 3,
  "descripcion": "El iPhone 15 Pro más avanzado con chip A17 Pro",
  "descripcion_corta": "iPhone 15 Pro con 256GB",
  "precio_pesos": 850000,
  "precio_usd": 1200,
  "precio_pesos_boolean": true,
  "precio_usd_boolean": true,
  "stock_cantidad": 15,
  "stock_minimo": 5,
  "condicion": "nuevo",
  "garantia_meses": 12,
  "destacado": true,
  "atributos": [
    {
      "id_atributo": 1,
      "valor": "256GB"
    },
    {
      "id_atributo": 2,
      "valor": "8GB"
    },
    {
      "id_atributo": 3,
      "valor": "100"
    },
    {
      "id_atributo": 4,
      "valor": "6.1"
    },
    {
      "id_atributo": 5,
      "valor": "A17 Pro"
    },
    {
      "id_atributo": 6,
      "valor": "48MP + 12MP + 12MP"
    },
    {
      "id_atributo": 7,
      "valor": "Negro Titanio"
    }
  ]
}
```

### Respuesta:
```json
{
  "message": "Producto creado exitosamente",
  "producto": {
    "id_product": 1,
    "slug": "iphone-15-pro-ip15pro-256-blk",
    "codigo": "IP15PRO-256-BLK",
    "nombre_product": "iPhone 15 Pro",
    "marca": {
      "id_marca": 1,
      "nombre": "Apple"
    },
    "tipo": {
      "id_tipo": 1,
      "nombre": "Smartphone"
    },
    "atributos": {
      "Almacenamiento": { "valor": "256GB", "unidad": "GB" },
      "RAM": { "valor": "8GB", "unidad": "GB" },
      "Batería": { "valor": "100", "unidad": "%" }
    },
    "variantes": [],
    "imagenes": []
  }
}
```

---

## 📱 EJEMPLO 2: Crear Smartphone con Variantes

```json
POST /productos

{
  "codigo": "SM-S23-ULTRA",
  "nombre_product": "Samsung Galaxy S23 Ultra",
  "modelo": "Galaxy S23 Ultra",
  "id_tipo": 1,
  "id_marca": 2,
  "id_categoria": 3,
  "descripcion": "El Galaxy más potente con S Pen integrado",
  "precio_pesos": 750000,
  "precio_usd": 1000,
  "precio_pesos_boolean": true,
  "precio_usd_boolean": true,
  "stock_cantidad": 0,
  "condicion": "nuevo",
  "garantia_meses": 24,
  "atributos": [
    {
      "id_atributo": 2,
      "valor": "12GB"
    },
    {
      "id_atributo": 3,
      "valor": "100"
    },
    {
      "id_atributo": 4,
      "valor": "6.8"
    }
  ],
  "variantes": [
    {
      "nombre": "256GB Negro",
      "sku": "SM-S23-ULTRA-256-BLK",
      "precio_adicional": 0,
      "stock_cantidad": 10,
      "atributos": [
        { "id_atributo": 1, "valor": "256GB" },
        { "id_atributo": 7, "valor": "Negro" }
      ]
    },
    {
      "nombre": "512GB Negro",
      "sku": "SM-S23-ULTRA-512-BLK",
      "precio_adicional": 100000,
      "stock_cantidad": 5,
      "atributos": [
        { "id_atributo": 1, "valor": "512GB" },
        { "id_atributo": 7, "valor": "Negro" }
      ]
    },
    {
      "nombre": "256GB Blanco",
      "sku": "SM-S23-ULTRA-256-WHT",
      "precio_adicional": 0,
      "stock_cantidad": 8,
      "atributos": [
        { "id_atributo": 1, "valor": "256GB" },
        { "id_atributo": 7, "valor": "Blanco" }
      ]
    }
  ]
}
```

---

## 🎮 EJEMPLO 3: Crear Consola

```json
POST /productos

{
  "codigo": "PS5-DIGITAL-825",
  "nombre_product": "PlayStation 5 Digital Edition",
  "modelo": "PS5 Digital",
  "id_tipo": 2,
  "id_marca": 3,
  "id_categoria": 2,
  "descripcion": "PlayStation 5 en versión digital sin lector de discos",
  "precio_usd": 450,
  "precio_usd_boolean": true,
  "precio_pesos_boolean": false,
  "stock_cantidad": 8,
  "condicion": "nuevo",
  "garantia_meses": 12,
  "destacado": true,
  "atributos": [
    {
      "id_atributo": 8,
      "valor": "825GB"
    },
    {
      "id_atributo": 9,
      "valor": "Digital"
    },
    {
      "id_atributo": 10,
      "valor": "1"
    },
    {
      "id_atributo": 11,
      "valor": "Blanco"
    }
  ]
}
```

---

## 💰 EJEMPLO 4: Producto en Oferta

```json
POST /productos

{
  "codigo": "IP14-128-OFERTA",
  "nombre_product": "iPhone 14",
  "modelo": "iPhone 14",
  "id_tipo": 1,
  "id_marca": 1,
  "precio_pesos": 600000,
  "precio_original_pesos": 750000,
  "precio_pesos_boolean": true,
  "oferta_boolean": true,
  "descuento_porcentaje": 20,
  "stock_cantidad": 25,
  "condicion": "nuevo",
  "atributos": [
    { "id_atributo": 1, "valor": "128GB" },
    { "id_atributo": 7, "valor": "Negro" }
  ]
}
```

---

## 📦 EJEMPLO 5: Producto Usado

```json
POST /productos

{
  "codigo": "IP13-256-USADO",
  "nombre_product": "iPhone 13 Pro (Usado)",
  "modelo": "iPhone 13 Pro",
  "id_tipo": 1,
  "id_marca": 1,
  "precio_pesos": 450000,
  "precio_pesos_boolean": true,
  "stock_cantidad": 3,
  "condicion": "usado",
  "garantia_meses": 6,
  "atributos": [
    { "id_atributo": 1, "valor": "256GB" },
    { "id_atributo": 3, "valor": "85" },
    { "id_atributo": 7, "valor": "Azul Sierra" }
  ]
}
```

---

## 🔄 ACTUALIZAR PRODUCTO

```
PUT /productos/:id
```

### Ejemplo: Actualizar precio y stock

```json
PUT /productos/1

{
  "precio_pesos": 900000,
  "stock_cantidad": 20,
  "oferta_boolean": true,
  "descuento_porcentaje": 10
}
```

### Ejemplo: Actualizar atributos

```json
PUT /productos/1

{
  "precio_pesos": 850000,
  "atributos": [
    { "id_atributo": 1, "valor": "512GB" },
    { "id_atributo": 2, "valor": "8GB" }
  ]
}
```

---

## 📋 OBTENER PRODUCTOS

### Todos los productos
```
GET /productos
```

### Con filtros
```
GET /productos?id_tipo=1&id_marca=1&oferta=true&limit=10
```

### Parámetros de query disponibles:
- `id_categoria`
- `id_marca`
- `id_tipo`
- `oferta` (true/false)
- `destacado` (true/false)
- `limit` (número)
- `offset` (número)

---

## 🔍 BUSCAR PRODUCTOS

```
GET /productos/buscar?q=iphone&id_tipo=1&precio_min=500000&precio_max=1000000
```

### Parámetros de búsqueda:
- `q` - Texto a buscar (nombre, descripción, modelo)
- `id_tipo` - Filtrar por tipo
- `id_marca` - Filtrar por marca
- `precio_min` - Precio mínimo
- `precio_max` - Precio máximo

---

## 📱 OBTENER PRODUCTO POR SLUG

```
GET /productos/:slug
```

Ejemplo:
```
GET /productos/iphone-15-pro-ip15pro-256-blk
```

Retorna el producto completo con:
- Marca
- Tipo
- Categoría
- Atributos formateados
- Variantes con sus atributos
- Imágenes

---

## ✏️ OBTENER PRODUCTO PARA EDITAR

```
GET /productos/modificar/:slug
```

Retorna toda la información del producto en formato crudo para cargar en formularios de edición.

---

## ❌ ELIMINAR PRODUCTO (Soft Delete)

```
DELETE /productos/:id
```

No elimina físicamente el producto, solo marca `activo = false`.

---

## 🖼️ SUBIR IMÁGENES

Las imágenes se suben junto con el producto usando `multipart/form-data`:

```javascript
// Frontend example
const formData = new FormData();
formData.append('codigo', 'IP15PRO-001');
formData.append('nombre_product', 'iPhone 15 Pro');
formData.append('id_tipo', '1');
// ... otros campos
formData.append('atributos', JSON.stringify([...]));
formData.append('variantes', JSON.stringify([...]));

// Agregar imágenes
files.forEach(file => {
  formData.append('images', file);
});

fetch('/productos', {
  method: 'POST',
  body: formData
});
```

---

## 🎯 ENDPOINTS DISPONIBLES

### Productos
```
POST   /productos                    - Crear producto
PUT    /productos/:id                - Actualizar producto
GET    /productos                    - Listar productos (con filtros)
GET    /productos/:slug              - Ver producto
GET    /productos/modificar/:slug    - Obtener para editar
GET    /productos/buscar             - Buscar productos
DELETE /productos/:id                - Eliminar (soft delete)
```

### Marcas
```
GET    /api/marcas
POST   /api/marcas
PUT    /api/marcas/:id
DELETE /api/marcas/:id
```

### Tipos
```
GET    /api/tipos
GET    /api/tipos/:id/atributos
POST   /api/tipos
PUT    /api/tipos/:id
DELETE /api/tipos/:id
```

### Atributos
```
GET    /api/atributos?id_tipo=1
POST   /api/atributos
PUT    /api/atributos/:id
DELETE /api/atributos/:id
```

### Variantes
```
GET    /api/variantes/producto/:id_product
POST   /api/variantes
PUT    /api/variantes/:id
PATCH  /api/variantes/:id/stock
DELETE /api/variantes/:id
```

---

## ✅ VALIDACIONES

### CrearProducto valida:
- ✅ Campos requeridos: `codigo`, `nombre_product`, `id_tipo`
- ✅ Código único
- ✅ Precios >= 0
- ✅ Stock >= 0
- ✅ Descuento entre 0-100

### Errores comunes:
```json
{
  "error": "Faltan campos requeridos: codigo, nombre_product, id_tipo"
}
```

```json
{
  "message": "Error al crear producto",
  "error": "codigo must be unique"
}
```

---

**TODO LISTO PARA CONSUMIR DESDE EL FRONTEND** ✅

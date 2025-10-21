# 🐳 REINICIAR MYSQL CON DOCKER - Guía Paso a Paso

## ✅ OPCIÓN 1: RÁPIDA (Eliminar y Recrear)

Esta es la forma más rápida y limpia para empezar desde cero.

### Paso 1: Ver contenedores MySQL activos

```bash
docker ps | grep mysql
```

o ver todos (incluso detenidos):

```bash
docker ps -a | grep mysql
```

### Paso 2: Detener el contenedor MySQL

```bash
# Si el contenedor se llama "mysql" o "innovate_mysql" (ajusta el nombre)
docker stop mysql

# O detener por ID
docker stop <CONTAINER_ID>
```

### Paso 3: Eliminar el contenedor

```bash
docker rm mysql

# O por ID
docker rm <CONTAINER_ID>
```

### Paso 4: (Opcional) Eliminar el volumen de datos

Si quieres eliminar COMPLETAMENTE los datos (recomendado):

```bash
# Ver volúmenes
docker volume ls

# Eliminar volumen específico
docker volume rm <VOLUME_NAME>

# O eliminar todos los volúmenes no usados
docker volume prune
```

### Paso 5: Crear nuevo contenedor MySQL limpio

```bash
docker run -d \
  --name mysql \
  -p 3306:3306 \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=innovate_db \
  -e MYSQL_USER=innovate_user \
  -e MYSQL_PASSWORD=innovate_password \
  mysql:8.0
```

### Paso 6: Esperar a que MySQL esté listo

```bash
# Verificar logs
docker logs mysql -f

# Esperar hasta ver: "ready for connections"
# Presiona Ctrl+C para salir de los logs
```

### Paso 7: (Opcional) Verificar conexión

```bash
docker exec -it mysql mysql -u innovate_user -pinnovate_password -e "SHOW DATABASES;"
```

Deberías ver:
```
+--------------------+
| Database           |
+--------------------+
| information_schema |
| innovate_db        |
| performance_schema |
+--------------------+
```

---

## ✅ OPCIÓN 2: SOLO REINICIAR (Mantiene estructura pero borra datos)

Si solo quieres reiniciar sin recrear el contenedor:

```bash
# Reiniciar contenedor
docker restart mysql

# Conectarse y borrar base de datos
docker exec -it mysql mysql -u root -proot -e "DROP DATABASE innovate_db; CREATE DATABASE innovate_db;"
```

---

## ✅ OPCIÓN 3: BORRAR SOLO LAS TABLAS (Sin recrear contenedor)

```bash
# Ejecutar el script SQL que creé antes
docker exec -i mysql mysql -u innovate_user -pinnovate_password innovate_db < drop-all-tables.sql
```

---

## 🚀 DESPUÉS DE REINICIAR MYSQL

### 1. Iniciar el servidor backend

```bash
cd back
npm run dev
```

Deberías ver:
```
✅ Conexión establecida correctamente.
⚠️  RECREANDO BASE DE DATOS (force: true)...
✅ Tablas recreadas exitosamente
📦 Sincronizando tablas base...
✅ Base de datos sincronizada correctamente
📊 Modelos disponibles:
  - Marcas, TiposProducto, Atributos
  - Productos, ProductoAtributos, Variantes
  - Usuarios (admin), Categorias, Imagenes
Servidor corriendo en http://localhost:3001
```

### 2. Ejecutar seed (en OTRA terminal)

```bash
cd back
node App/seeds/seed-initial-data.js
```

Deberías ver:
```
🌱 Iniciando seed de datos...
📦 Creando marcas...
✅ 7 marcas creadas
📦 Creando categorías...
✅ 6 categorías creadas
📦 Creando tipos de producto...
✅ 7 tipos de producto creados
📦 Creando atributos para Smartphones...
✅ Atributos de Smartphone creados
📦 Creando atributos para Consolas...
✅ Atributos de Consola creados
📦 Creando atributos globales...
✅ Atributos globales creados

🎉 Seed completado exitosamente!

📊 Resumen:
  - Marcas: 7
  - Categorías: 6
  - Tipos de Producto: 7
  - Atributos: 16+
```

### 3. Desactivar force:true

Abre `back/App/server.js` y comenta las líneas 233-235:

```javascript
// ⚠️ RECREAR BASE DE DATOS - Comentado después de la primera ejecución
// console.log("⚠️  RECREANDO BASE DE DATOS (force: true)...");
// await sequelize.sync({ force: true });
// console.log("✅ Tablas recreadas exitosamente");
```

El servidor se reiniciará automáticamente (nodemon).

### 4. Verificar con Postman/Thunder Client

```bash
# Obtener marcas
GET http://localhost:3001/api/marcas

# Obtener tipos
GET http://localhost:3001/api/tipos

# Obtener atributos
GET http://localhost:3001/api/atributos
```

---

## 🔍 COMANDOS ÚTILES DE DOCKER

### Ver contenedores en ejecución
```bash
docker ps
```

### Ver todos los contenedores
```bash
docker ps -a
```

### Ver logs en tiempo real
```bash
docker logs mysql -f
```

### Ejecutar comandos MySQL directamente
```bash
docker exec -it mysql mysql -u innovate_user -pinnovate_password innovate_db
```

### Inspeccionar contenedor
```bash
docker inspect mysql
```

### Ver uso de recursos
```bash
docker stats mysql
```

### Eliminar TODO y empezar desde cero
```bash
docker stop mysql
docker rm mysql
docker volume prune
docker run -d --name mysql -p 3306:3306 \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=innovate_db \
  -e MYSQL_USER=innovate_user \
  -e MYSQL_PASSWORD=innovate_password \
  mysql:8.0
```

---

## ⚠️ IMPORTANTE

1. **Espera a que MySQL esté listo**: Después de crear el contenedor, espera 10-20 segundos antes de iniciar el backend.

2. **Verifica las credenciales**: Asegúrate de que el `.env` del backend coincida con las variables del contenedor:
   ```
   DB_NAME=innovate_db
   DB_USER=innovate_user
   DB_PASSWORD=innovate_password
   DB_HOST=localhost
   ```

3. **Desactiva force:true**: Después de la primera ejecución exitosa, SIEMPRE comenta el `force:true` para no perder datos.

---

## 🎯 RESUMEN RÁPIDO

```bash
# 1. Eliminar contenedor actual
docker stop mysql && docker rm mysql && docker volume prune

# 2. Crear nuevo contenedor
docker run -d --name mysql -p 3306:3306 \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=innovate_db \
  -e MYSQL_USER=innovate_user \
  -e MYSQL_PASSWORD=innovate_password \
  mysql:8.0

# 3. Esperar 20 segundos
sleep 20

# 4. Iniciar backend (en otra terminal)
cd back && npm run dev

# 5. Ejecutar seed (espera a que el backend esté listo)
node App/seeds/seed-initial-data.js

# 6. Comentar force:true en server.js

# 7. ¡Listo! 🎉
```

---

**¡TODO LISTO PARA EMPEZAR A USAR EL BACKEND!** 🚀
# Guía de Despliegue en Render

Esta guía te llevará paso a paso para desplegar tu proyecto en **Render**.

---

## 📋 Requisitos Previos

✅ Cuenta de GitHub (gratis)
✅ Cuenta de Render (gratis)
✅ Proyecto con todos los archivos
✅ Imagen incluida en `images/cloud-infrastructure.jpg`

---

## ⏱️ Tiempo Estimado

- **Primera vez**: 20-30 minutos
- **Con experiencia**: 10 minutos

---

## 🚀 PASO 1: Subir el Proyecto a GitHub

Tienes 3 opciones (elige la que prefieras):

### 🟢 Opción A: GitHub Desktop (MÁS FÁCIL)

1. **Descargar GitHub Desktop**
   - Ve a [desktop.github.com](https://desktop.github.com)
   - Descarga e instala

2. **Crear Repositorio**
   - Abre GitHub Desktop
   - File → Add Local Repository
   - Selecciona la carpeta `proyecto-cloud-estatico`
   - Si pide crear repo: Click "Create Repository"

3. **Publicar en GitHub**
   - Click en "Publish repository" (arriba)
   - Nombre: `proyecto-cloud-render`
   - Marca "Public"
   - Click "Publish repository"

✅ **¡Listo!** Tu proyecto ya está en GitHub

---

### 🟡 Opción B: Subida Manual en GitHub.com

1. **Crear Repositorio**
   - Ve a [github.com/new](https://github.com/new)
   - Repository name: `proyecto-cloud-render`
   - Marca "Public"
   - NO marques "Add README"
   - Click "Create repository"

2. **Subir Archivos**
   - En la página del repositorio nuevo
   - Click "uploading an existing file"
   - Arrastra TODOS los archivos y carpetas
   - Commit message: "Initial commit"
   - Click "Commit changes"

✅ **¡Listo!** Archivos subidos

---

### 🔴 Opción C: Línea de Comandos (Avanzado)

```bash
# Navega a la carpeta del proyecto
cd "proyecto-cloud-estatico"

# Inicializa Git
git init

# Añade todos los archivos
git add .

# Crea el commit
git commit -m "Initial commit"

# Renombra la rama a main
git branch -M main

# Conecta con tu repositorio (reemplaza TU-USUARIO)
git remote add origin https://github.com/TU-USUARIO/proyecto-cloud-render.git

# Sube los archivos
git push -u origin main
```

✅ **¡Listo!** Proyecto en GitHub

---

## 🎨 PASO 2: Registrarse en Render

1. **Ir a Render**
   - Ve a [render.com](https://render.com)
   - Click en "Get Started for Free"

2. **Crear Cuenta**
   - Opción recomendada: "Sign up with GitHub"
   - Esto facilita la conexión después
   - Autoriza a Render

3. **Verificar Email**
   - Si usaste email, verifica tu correo

✅ **¡Cuenta creada!**

---

## 🔗 PASO 3: Conectar Repositorio

1. **Acceder al Dashboard**
   - Inicia sesión en [dashboard.render.com](https://dashboard.render.com)

2. **Nuevo Static Site**
   - Click en "New +" (botón azul, arriba derecha)
   - Selecciona "Static Site"

3. **Conectar GitHub** (primera vez)
   - Si es tu primera vez: "Connect GitHub"
   - Autoriza a Render
   - Selecciona acceso a repositorios

4. **Buscar tu Repositorio**
   - Busca: `proyecto-cloud-render`
   - Click en "Connect"

✅ **Repositorio conectado!**

---

## ⚙️ PASO 4: Configurar el Deploy

En la pantalla de configuración, llena así:

```
Name: proyecto-cloud-final
      (o elige tu nombre preferido, sin espacios)

Branch: main
        (o master, según tu repo)

Root Directory: (DEJAR VACÍO)

Build Command: (DEJAR VACÍO)
               ⚠️ Muy importante: NO escribas nada aquí

Publish Directory: .
                   ⚠️ Solo un punto (.)

Auto-Deploy: Yes
             (se actualiza automáticamente con cambios)
```

### ⚠️ Configuración Crítica

| Campo | Valor | Importante |
|-------|-------|-----------|
| Build Command | VACÍO | ✅ No compilamos nada |
| Publish Directory | `.` (un punto) | ✅ Todo el directorio |

---

## 🚀 PASO 5: Desplegar

1. **Crear Static Site**
   - Revisa que todo esté correcto
   - Click en "Create Static Site" (botón azul, abajo)

2. **Esperar el Deploy**
   - Verás logs en tiempo real
   - Proceso tarda 1-3 minutos
   - Mensajes esperados:
     ```
     ==> Cloning from https://github.com/...
     ==> Deploying your site
     ==> Build succeeded 🎉
     ==> Deploy succeeded 🎉
     ```

3. **Obtener URL**
   - En la parte superior verás tu URL:
   - `https://proyecto-cloud-final.onrender.com`
   - **¡COPIA ESTA URL!** La necesitas para tu informe

✅ **¡Sitio desplegado exitosamente!**

---

## ✅ PASO 6: Verificación

### Probar el Sitio

1. **Página Principal**
   - Abre: `https://tu-proyecto.onrender.com`
   - ✅ Debe cargar completamente
   - ✅ Verifica la imagen
   - ✅ Verifica el candado 🔒 (HTTPS)

2. **Página 404**
   - Prueba: `https://tu-proyecto.onrender.com/pagina-inexistente`
   - ✅ Debe mostrar tu página de error personalizada

3. **Responsive**
   - Abre en móvil o usa F12 → Device Toolbar
   - ✅ Debe verse bien en móvil

4. **Consola**
   - Presiona F12
   - Ve a "Console"
   - ✅ No debe haber errores rojos

### 📸 Capturas de Pantalla

Toma estas capturas para tu informe:

- [ ] Dashboard de Render con tu sitio activo
- [ ] Logs del deploy exitoso ("Deploy succeeded 🎉")
- [ ] Sitio funcionando (URL visible)
- [ ] Página 404 personalizada
- [ ] Candado HTTPS (click en él para ver certificado)
- [ ] Vista móvil (responsive)

---

## 📊 PASO 7: Pruebas de Rendimiento

### Google PageSpeed Insights

1. Ve a [pagespeed.web.dev](https://pagespeed.web.dev)
2. Pega tu URL de Render
3. Click "Analizar"
4. Espera resultados (30-60 segundos)
5. **Captura de pantalla**

Anota:
- Performance Score: _____ / 100
- First Contentful Paint: _____ s
- Largest Contentful Paint: _____ s
- Total Blocking Time: _____ ms

### WebPageTest (Opcional)

1. Ve a [webpagetest.org](https://webpagetest.org)
2. Pega tu URL
3. Location: "Virginia, USA"
4. Click "Start Test"
5. Espera 2-3 minutos
6. **Captura resultados**

---

## 📝 Información para tu Informe

### Datos del Despliegue

```
═══════════════════════════════════════════════════
INFORMACIÓN DEL DESPLIEGUE
═══════════════════════════════════════════════════

Servicio utilizado: Render
URL pública: https://_____________________________.onrender.com
Fecha de despliegue: _____________________
Tiempo de despliegue: _____ minutos

═══════════════════════════════════════════════════
INFORMACIÓN TÉCNICA
═══════════════════════════════════════════════════

Región principal: us-west (Oregon, USA)
Regiones CDN: Global (CloudFlare)
Tipo de almacenamiento: Static Site Hosting
Modelo de servicio: PaaS (Platform as a Service)
Escalabilidad: Automática

═══════════════════════════════════════════════════
SEGURIDAD
═══════════════════════════════════════════════════

HTTPS: ✅ Sí
Certificado SSL: Let's Encrypt
Renovación: Automática
Permisos: Público

═══════════════════════════════════════════════════
RENDIMIENTO
═══════════════════════════════════════════════════

Tiempo de carga: _____ segundos
First Contentful Paint: _____ ms
PageSpeed Score: _____ / 100
Latencia promedio: _____ ms
```

---

## 🔧 Solución de Problemas

### ❌ Problema: Build Failed

**Error**: "Build failed" en los logs

**Causas comunes**:
- Build Command no está vacío
- Publish Directory incorrecto

**Solución**:
1. Ve a Settings de tu sitio
2. Verifica:
   - Build Command: VACÍO
   - Publish Directory: `.` (un punto)
3. Click "Save Changes"
4. Ve a "Deploys" → "Trigger deploy" → "Clear cache & deploy"

---

### ❌ Problema: Página en Blanco

**Síntoma**: El sitio carga pero está vacío

**Causa**: `index.html` no está en la raíz

**Solución**:
1. Ve a tu repositorio en GitHub
2. Verifica que `index.html` esté en la raíz (NO en subcarpetas)
3. Si está en subcarpeta, muévelo a la raíz
4. Render se redesplegará automáticamente

---

### ❌ Problema: Imagen No Aparece

**Síntoma**: La página carga pero sin imagen

**Causa**: Archivo no existe o ruta incorrecta

**Solución**:
1. Verifica en GitHub que exista: `images/cloud-infrastructure.jpg`
2. Verifica el nombre exacto (case-sensitive)
3. Si falta, añádela a GitHub
4. Render se redesplegará automáticamente

---

### ❌ Problema: 404 No Funciona

**Síntoma**: Al ir a URL inexistente sale error genérico

**Causa**: Render no detectó `404.html`

**Solución**:
1. Verifica que `404.html` esté en la raíz del repo
2. Nombre exacto: `404.html` (minúsculas)
3. Espera 5 minutos después del deploy
4. Si persiste, redeploy: Deploys → "Trigger deploy"

---

### ❌ Problema: HTTPS No Aparece

**Síntoma**: No hay candado en el navegador

**Causa**: Certificado SSL en proceso

**Solución**:
- Espera 5-10 minutos después del primer deploy
- Render genera el certificado automáticamente
- Refresca con Ctrl + F5
- Si persiste después de 15 min, contacta soporte de Render

---

### ❌ Problema: Render No Encuentra mi Repo

**Síntoma**: El repositorio no aparece en la lista

**Causa**: Permisos de GitHub

**Solución**:
1. Ve a GitHub → Settings → Applications
2. Busca "Render"
3. Click "Configure"
4. Da acceso a tu repositorio específico
5. Vuelve a Render y refresca

---

### ❌ Problema: CSS/JS No Se Aplican

**Síntoma**: Sitio sin estilos o funcionalidad

**Causa**: Rutas incorrectas en HTML

**Solución**:
1. Verifica en `index.html`:
   ```html
   <link rel="stylesheet" href="css/style.css">
   <script src="js/main.js"></script>
   ```
2. Verifica que las carpetas `css/` y `js/` existan en GitHub
3. Estructura debe ser:
   ```
   /
   ├── index.html
   ├── css/
   │   └── style.css
   └── js/
       └── main.js
   ```

---

## 🎓 Conceptos Técnicos

### ¿Qué es Render?

Render es una **plataforma PaaS** (Platform as a Service) que permite desplegar aplicaciones web sin gestionar servidores. Se encarga de:
- Hosting
- HTTPS automático
- CDN global
- Escalado automático
- Deploy continuo

### ¿En qué región están mis datos?

Tu sitio se aloja en **us-west (Oregon, USA)** por defecto, pero Render usa **CDN de CloudFlare**, distribuyendo tu contenido globalmente. Los usuarios acceden desde el servidor más cercano a su ubicación.

### ¿Qué es un CDN?

**CDN** (Content Delivery Network) es una red de servidores distribuidos globalmente que cachean tu contenido.

**Funcionamiento**:
1. Usuario en España solicita tu sitio
2. CDN detecta su ubicación
3. Sirve desde servidor en Europa (más cercano)
4. Reduce latencia de ~200ms a ~20ms

### Ventajas de Render

| Característica | Beneficio |
|---------------|-----------|
| ✅ Deploy automático | Cambios en Git = Deploy automático |
| ✅ HTTPS gratuito | Certificado SSL sin configuración |
| ✅ CDN incluido | Rendimiento global sin costo extra |
| ✅ Rollbacks fáciles | Volver a versiones anteriores en 1 click |
| ✅ Preview URLs | Probar ramas antes de deploy |
| ✅ Sin servidores | No gestionar infraestructura |

### Diferencia entre PaaS e IaaS

| Aspecto | PaaS (Render) | IaaS (AWS EC2) |
|---------|---------------|----------------|
| Gestión de servidores | ❌ No | ✅ Sí |
| Configuración | Mínima | Completa |
| Escalabilidad | Automática | Manual |
| HTTPS | Automático | Manual |
| Complejidad | Baja | Alta |
| Ideal para | Sitios web, apps | Infraestructura custom |

### Seguridad en Render

- **HTTPS**: Todas las conexiones encriptadas (TLS 1.2+)
- **DDoS Protection**: Incluido con CloudFlare
- **Certificado SSL**: Let's Encrypt, renovación automática cada 90 días
- **Headers de seguridad**: Configurables en Settings

---

## 🎯 Checklist Final

Antes de entregar tu proyecto:

- [ ] ✅ Sitio desplegado y funcionando
- [ ] ✅ URL copiada y guardada
- [ ] ✅ HTTPS activo (candado verde)
- [ ] ✅ Imagen visible en la página
- [ ] ✅ Página 404 funciona correctamente
- [ ] ✅ Responsive en móvil
- [ ] ✅ Capturas de pantalla tomadas
- [ ] ✅ Pruebas de rendimiento realizadas
- [ ] ✅ Datos anotados para el informe
- [ ] ✅ Sin errores en consola

---

## 📚 Recursos Adicionales

### Documentación Oficial
- [Render Static Sites](https://render.com/docs/static-sites)
- [Deploy Guide](https://render.com/docs/deploy-your-first-site)
- [Custom Domains](https://render.com/docs/custom-domains)

### Soporte
- [Community Forum](https://community.render.com/)
- [Status Page](https://status.render.com/)
- Support: support@render.com

### Aprendizaje
- [GitHub Desktop Guide](https://docs.github.com/en/desktop)
- [Git Basics](https://git-scm.com/book/es/v2)
- [Static Sites Explained](https://render.com/docs/static-sites)

---

## 🎉 ¡Felicidades!

Has desplegado exitosamente tu sitio en Render. Ahora tienes:

✅ Un sitio web público con HTTPS
✅ URL profesional
✅ Deploy automático configurado
✅ Experiencia práctica con PaaS
✅ Conocimientos de CDN y cloud computing

**Próximos pasos**:
1. Anota toda la información técnica
2. Completa las pruebas de rendimiento
3. Prepara tu informe con las capturas
4. ¡Comparte tu URL!

---

**¿Preguntas?** Revisa la sección de Solución de Problemas o consulta la documentación oficial de Render.

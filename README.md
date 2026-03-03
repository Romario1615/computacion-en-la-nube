# Proyecto Cloud - Despliegue en Render

Sitio web estático desplegado en **Render** para demostrar conceptos de computación en la nube (PaaS).

## 📁 Estructura del Proyecto

```
proyecto-cloud-estatico/
├── index.html              # Página principal
├── 404.html               # Página de error
├── css/
│   ├── style.css          # Estilos página principal
│   └── 404.css            # Estilos página de error
├── js/
│   └── main.js            # JavaScript principal
├── images/
│   └── cloud-infrastructure.jpg  # Imagen principal (incluida)
└── README.md              # Este archivo
```

## 🚀 Despliegue en Render

### Pasos Rápidos

1. **Sube el proyecto a GitHub**
   - Crea un repositorio en GitHub
   - Sube todos los archivos del proyecto

2. **Conecta con Render**
   - Regístrate en [render.com](https://render.com)
   - Crea un nuevo "Static Site"
   - Conecta tu repositorio de GitHub

3. **Configura el deploy**
   - Build Command: (dejar vacío)
   - Publish Directory: `.`
   - Deploy automático

4. **¡Listo!**
   - Obtendrás una URL: `https://tu-proyecto.onrender.com`
   - HTTPS automático incluido

## 📖 Documentación Completa

Ver [GUIA-DESPLIEGUE.md](GUIA-DESPLIEGUE.md) para instrucciones detalladas paso a paso.

## ✅ Verificación

Después del despliegue, verifica:
- [x] Sitio carga con HTTPS
- [x] Imagen visible
- [x] Página 404 funciona
- [x] Diseño responsive

## 🎓 Información del Proyecto

**Curso**: Computación en la Nube
**Tema**: Despliegue y Gestión de Activos (Modelo PaaS)
**Plataforma**: Render
**Objetivo**: Comprender regiones, disponibilidad, latencia y seguridad en la nube

## 📊 Características de Render

- ✅ Deploy automático desde Git
- ✅ HTTPS gratuito (Let's Encrypt)
- ✅ CDN global incluido
- ✅ Página 404 personalizada
- ✅ Sin gestión de servidores
- ✅ Región: us-west (Oregon)

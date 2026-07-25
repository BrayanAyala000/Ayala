#!/bin/bash
# ============================================
# DEPLOYMENT SCRIPT - Brayan Ayala Portfolio
# ============================================
# Ejecutar en el servidor después de subir los archivos
# chmod +x deploy.sh && ./deploy.sh

echo "🚀 Iniciando deploy del portfolio..."

# 1. Instalar dependencias de PHP
echo "📦 Instalando dependencias..."
composer install --no-dev --optimize-autoloader --no-interaction

# 2. Configurar .env
echo "⚙️ Configurando entorno..."
if [ ! -f .env ]; then
    cp .env.production .env
    php artisan key:generate --force
fi

# 3. Crear base de datos SQLite si no existe
echo "🗄️ Configurando base de datos..."
touch database/database.sqlite

# 4. Ejecutar migraciones
echo "📋 Ejecutando migraciones..."
php artisan migrate --force

# 5. Sembrar datos iniciales
echo "🌱 Sembrando datos..."
php artisan db:seed --force

# 6. Crear storage link
echo "🔗 Creando storage link..."
php artisan storage:link --force

# 7. Optimizar Laravel
echo "⚡ Optimizando Laravel..."
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan event:cache

# 8. Permisos
echo "🔐 Configurando permisos..."
chmod -R 775 storage
chmod -R 775 bootstrap/cache

# 9. Verificar invitaciones
echo "📁 Verificando carpetas de invitaciones..."
for inv in inv-carrusel inv-whatsapp inv-3d inv-revista inv-juego inv-pixel inv-hacker inv-spotify inv-instagram inv-minecraft inv-anime inv-mario; do
    if [ -d "public/$inv" ]; then
        echo "  ✅ $inv encontrado"
    else
        echo "  ⚠️ $inv NO encontrado"
    fi
done

echo ""
echo "✅ ¡Deploy completado!"
echo "🌐 Tu web está en: https://tu-dominio.com"
echo "🔐 Admin: https://tu-dominio.com/admin"
echo "📧 Login: admin@brayan.dev / password123"

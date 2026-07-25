<?php
/**
 * Generador de iconos PWA - Brayan Ayala
 * Ejecutar: php generate-icons.php
 * Necesita PHP con extensión GD habilitada
 */

$sizes = [72, 96, 128, 144, 192, 512];
$outputDir = __DIR__ . '/public/icons';

if (!is_dir($outputDir)) {
    mkdir($outputDir, 0755, true);
}

foreach ($sizes as $size) {
    $img = imagecreatetruecolor($size, $size);
    
    // Fondo gradiente oscuro
    $bg1 = imagecolorallocate($img, 10, 10, 10);
    $bg2 = imagecolorallocate($img, 0, 40, 30);
    
    // Dibujar gradiente
    for ($y = 0; $y < $size; $y++) {
        $r = (int)(10 + (0 - 10) * $y / $size);
        $g = (int)(10 + (40 - 10) * $y / $size);
        $b = (int)(10 + (30 - 10) * $y / $size);
        $color = imagecolorallocate($img, $r, $g, $b);
        imageline($img, 0, $y, $size, $y, $color);
    }
    
    // Color del texto
    $green = imagecolorallocate($img, 0, 255, 136);
    $cyan = imagecolorallocate($img, 0, 204, 255);
    
    // Texto "BA"
    $fontSize = (int)($size * 0.35);
    $font = 5; // GD built-in font
    $text = 'BA';
    
    // Centrar texto
    $textWidth = imagefontwidth($font) * strlen($text);
    $textHeight = imagefontheight($font);
    $x = ($size - $textWidth) / 2;
    $y = ($size - $textHeight) / 2;
    
    // Sombra
    imagestring($img, $font, $x + 2, $y + 2, $text, $green);
    // Texto principal
    imagestring($img, $font, $x, $y, $text, $cyan);
    
    // Borde circular
    imagesetthickness($img, 3);
    imagearc($img, $size/2, $size/2, $size-4, $size-4, 0, 360, $green);
    
    $filename = $outputDir . '/icon-' . $size . '.png';
    imagepng($img, $filename);
    imagedestroy($img);
    
    echo "✅ Icon-{$size}x{$size} generado\n";
}

echo "\n🎉 Todos los iconos generados en: {$outputDir}\n";
echo "Ejecuta este script con: php generate-icons.php\n";

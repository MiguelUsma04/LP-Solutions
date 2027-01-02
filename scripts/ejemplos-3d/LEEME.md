# Escena 3D de /ejemplos/electronica

`public/ejemplos/electronica/escena.js` se genera desde esta carpeta. Después de cambiar algo:

    npm i --no-save three esbuild
    npx esbuild scripts/ejemplos-3d/escena.js --bundle --minify --format=esm --outfile=public/ejemplos/electronica/escena.js

`productos.js` dibuja cada producto con fondo transparente (`window.dibujar`) para sacar las imágenes `.webp`.

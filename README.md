# dbp-si-2026-Sanchez-Ruiz

Repositorio grupal de la asignatura **Desarrollo Basado en Plataformas**, paralelo B, de la carrera de Sistemas de Información (Facultad de Ciencias Informáticas).

## Integrantes

| Integrante | Usuario de GitHub | Carpeta |
| --- | --- | --- |
| Alan Ricardo Sánchez Cantos | [asanchez6497-creator](https://github.com/asanchez6497-creator) | `sanchez/` |
| Juan Sebastián Ruiz Giler | [JuanSebs0](https://github.com/JuanSebs0) | `ruiz/` |

## Proyectos

Cada integrante subió sus prácticas de las clases 10 y 11 en la carpeta con su apellido.

- **clase10-mi-primer-backend**: primer servidor con Node.js y Express. Tiene una ruta con un mensaje y una segunda ruta con el nombre de cada integrante.
- **clase11-api-productos**: API REST de productos con Express. Permite crear, listar, editar y eliminar productos, y trae una página sencilla en la carpeta `public` para probarla.

## Cómo ejecutar los proyectos

Hace falta tener Node.js instalado. Después de clonar el repositorio:

    git clone https://github.com/asanchez6497-creator/dbp-si-2026-Sanchez-Ruiz-.git
    cd dbp-si-2026-Sanchez-Ruiz-

Luego entra a la carpeta del proyecto que quieras probar, instala las dependencias y arráncalo. Por ejemplo, para la clase 10 de Juan:

    cd ruiz/clase10-mi-primer-backend
    npm install
    node server.js

Con los otros proyectos es igual, solo cambia la ruta:

- `ruiz/clase11-api-productos`
- `sanchez/clase10-mi-primer-backend`
- `sanchez/clase11-api-productos`

La carpeta `node_modules` no está en el repositorio; se genera al ejecutar `npm install`.
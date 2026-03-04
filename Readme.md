# Sistema de Facturación ALQUIPC

## Descripción del Proyecto

El sistema de facturación ALQUIPC es una aplicación web desarrollada en HTML, CSS y JavaScript que permite calcular el valor del alquiler de equipos de cómputo portátiles por días.

El sistema fue construido para reemplazar un aplicativo anterior que presentaba múltiples errores de funcionamiento.

## Funcionalidades

- Registro del número de equipos (mínimo 2)
- Registro de días iniciales y días adicionales
- Selección del tipo de alquiler:
  - Dentro de la ciudad
  - Fuera de la ciudad (+5%)
  - Dentro del establecimiento (-5%)
- Cálculo automático del total a pagar
- Generación automática de ID de cliente
- Visualización del resumen de factura (sin opción de impresión)

## Reglas de Negocio

- Valor por equipo por día: $35.000
- Recargo del 5% si es fuera de la ciudad
- Descuento del 5% si es dentro del establecimiento
- Descuento del 2% por día adicional (máximo 10%)
- El descuento por días adicionales aplica solo si los días iniciales son 3 o mas

## Tecnologías Utilizadas

- HTML5
- CSS3
- JavaScript

## Instalación y Uso

1. **Descargar o clonar el repositorio:**
   git clone https://github.com/jpabloruiz-sketch/alquipc?tab=readme-ov-file

2. Abrir la carpeta del proyecto

3. Ejecutar el archivo:
   index.html

No requiere instalación de dependencias.

## Despliegue en GitHub Pages

1. Subir el proyecto a un repositorio en GitHub
2. Ir a:
   Settings → Pages
3. En "Source" seleccionar:
   Deploy from branch
4. Elegir:
   Branch: main
   Folder: /root
5. Guardar cambios

GitHub generará un enlace público para visualizar el aplicativo en línea.

## Calidad del Software

El proyecto fue desarrollado aplicando los estándares del Modelo de Calidad de McCall, garantizando:

- Corrección
- Confiabilidad
- Usabilidad
- Eficiencia
- Mantenibilidad
- Portabilidad
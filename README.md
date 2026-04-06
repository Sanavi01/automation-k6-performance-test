# automation-k6-performance-test

Proyecto de pruebas de rendimiento con [k6](https://k6.io/) para validar el API de Automation Exercise.

## Qué se hizo
- Prueba de carga en `tests/load.test.js` con escenario `ramping-vus`.
- Prueba de estrés en `tests/stress.test.js`.
- Validación de respuestas HTTP, tiempos de respuesta y tasa de error.
- Generación de reportes en JSON y HTML dentro de `results/`.
- Uso de métricas personalizadas para latencia y errores.

## Herramientas usadas
- k6
- k6-reporter
- JavaScript ES Modules

## Ejecución
- `k6 run tests/load.test.js --summary-export=results/load.json`
- `k6 run tests/stress.test.js --summary-export=results/stress.json`

## Configuración
- La URL base se define en `config/config.js` o con la variable de entorno `BASE_URL`.

## Evidencia visual

### Reporte de carga
![Reporte de carga 1](pictures/k6-report.png)

![Reporte de carga 2](pictures/k6-report2.png)

### Reporte de estrés
![Reporte de estrés](pictures/k6-stress-report.png)

## Reflexión de resultados

### 1. Panorama general

Se ejecutaron dos escenarios complementarios: **prueba de carga** y **prueba de estrés**. Ambos permitieron evaluar el comportamiento del servicio en condiciones distintas y medir no solo su estabilidad funcional, sino también su capacidad de respuesta cuando aumenta la demanda.

### 2. Resultados de la prueba de carga

La prueba de carga mostró un comportamiento **funcionalmente estable**. Se registraron **320 solicitudes**, **160 iteraciones** y un máximo de **10 usuarios virtuales**, sin fallos en checks ni en respuestas HTTP. Esto indica que el flujo principal del sistema responde correctamente bajo una carga controlada.

**Señalamientos clave:**

- **0 solicitudes fallidas**: el servicio respondió correctamente en todas las peticiones.
- **0 checks fallidos**: las validaciones definidas en la prueba se cumplieron por completo.
- **`http_req_duration` promedio de 456.43 ms**: el tiempo medio fue aceptable.
- **`http_req_duration` p95 de 904.90 ms**: el umbral de 800 ms fue superado, lo que revela variabilidad en la latencia.

### 3. Resultados de la prueba de estrés

La prueba de estrés mostró el punto en el que el sistema empieza a perder consistencia. Con un máximo de **50 usuarios virtuales** y **852 solicitudes** totales, se identificaron **34 solicitudes fallidas** y **2 umbrales incumplidos**. En este escenario, el servicio ya no mantuvo el mismo nivel de estabilidad observado en la prueba de carga.

**Señalamientos clave:**

- **3.99% de solicitudes fallidas**: el sistema empezó a rechazar o no resolver correctamente parte del tráfico.
- **`http_req_duration` promedio de 2619.24 ms**: la latencia creció de forma importante frente a la prueba de carga.
- **`http_req_duration` p95 de 3704.87 ms**: la mayor parte de las solicitudes más lentas quedó muy por encima del objetivo.
- **Solo 37 verificaciones de tiempo exitosas frente a 815 fallidas**: la meta de respuesta rápida prácticamente no se sostuvo bajo estrés.

### 4. Interpretación comparativa

La comparación entre ambas pruebas deja una lectura clara: el sistema **funciona bien con carga moderada**, pero **no escala de forma consistente cuando la presión aumenta**. En carga, el servicio responde y valida correctamente; en estrés, la latencia sube de manera marcada y comienzan a aparecer fallos reales.

**Lectura técnica:**

- **Bajo carga**: el servicio es estable, aunque con picos de latencia que ya superan el umbral.
- **Bajo estrés**: el backend muestra saturación, aumenta el tiempo de espera y aparecen fallos en solicitudes y checks.
- **Cuello de botella probable**: la mayor parte del tiempo se consume esperando respuesta del servidor, no en el envío de la petición.

### 5. Conclusión

En conclusión, los resultados muestran un sistema **correcto en funcionalidad**, pero con una **capacidad de rendimiento limitada** cuando la demanda crece. La prueba de carga confirma que el flujo principal responde, mientras que la prueba de estrés evidencia que el servicio pierde estabilidad, eleva la latencia y empieza a fallar.

**Conclusión final:** el siguiente paso debería centrarse en revisar el backend o el endpoint probado para reducir tiempos de espera, mejorar la consistencia de respuesta y soportar mejor escenarios de alta concurrencia.
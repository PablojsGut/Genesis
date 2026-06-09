# REGLAS LABORALES CHILE PARA GENERACIÓN DE TURNOS (ACTUALIZADO 2026)

## Objetivo

Este documento define las reglas laborales que deben respetarse al generar, validar o modificar horarios de trabajo para trabajadores contratados bajo el Código del Trabajo de Chile.

---

# 1. Evolución de la Ley de 40 Horas

La jornada ordinaria máxima semanal se reduce gradualmente según la Ley 21.561.

| Fecha de inicio     | Máximo semanal |
| ------------------- | -------------- |
| Hasta 25 abril 2024 | 45 horas       |
| Desde 26 abril 2024 | 44 horas       |
| Desde 26 abril 2026 | 42 horas       |
| Desde 26 abril 2028 | 40 horas       |

## Regla

Para cualquier fecha programada:

```pseudo
si fecha < 2024-04-26:
    max_horas_semanales = 45

si fecha >= 2024-04-26 y fecha < 2026-04-26:
    max_horas_semanales = 44

si fecha >= 2026-04-26 y fecha < 2028-04-26:
    max_horas_semanales = 42

si fecha >= 2028-04-26:
    max_horas_semanales = 40
```

---

# 2. Jornada Ordinaria Diaria

## Regla

La jornada ordinaria no puede exceder:

```text
10 horas ordinarias por día
```

Validación:

```pseudo
si horas_ordinarias_dia > 10:
    ERROR
```

---

# 3. Distribución Semanal

La jornada puede distribuirse entre:

```text
4 a 6 días por semana
```

Validación:

```pseudo
si dias_trabajados_semana < 4:
    advertencia

si dias_trabajados_semana > 6:
    ERROR
```

---

# 4. Colación

Todo trabajador debe disponer de:

```text
30 minutos mínimos de colación
```

La colación normalmente NO se considera tiempo trabajado.

Validación:

```pseudo
si jornada > 5 horas:
    exigir_colacion = true

si colacion < 30 minutos:
    ERROR
```

---

# 5. Horas Extraordinarias

## Límite

```text
Máximo 2 horas extra por día
```

## Pago

```text
Recargo mínimo del 50%
```

Validación:

```pseudo
si horas_extra_dia > 2:
    ERROR
```

---

# 6. Descanso Semanal

Todo trabajador debe tener descanso semanal.

Para trabajadores NO afectos al Artículo 38:

```text
Descanso obligatorio los domingos y festivos.
```

---

# 7. Trabajadores Afectos al Artículo 38

Ejemplos:

* Restaurantes
* Hoteles
* Cafeterías
* Clínicas
* Hospitales
* Seguridad
* Transporte
* Retail
* Supermercados

Estos trabajadores pueden ser programados:

```text
Domingos
Festivos
Feriados
```

Pero deben recibir descansos compensatorios.

---

# 8. Domingos Trabajados

## Regla General

Un trabajador afecto al Artículo 38 puede trabajar domingos.

## Descanso Compensatorio

Por cada domingo trabajado:

```text
Debe existir un día de descanso compensatorio.
```

Validación:

```pseudo
si domingo_trabajado:
    exigir_descanso_compensatorio = true
```

---

# 9. Domingos Libres Obligatorios

Trabajadores afectos al Artículo 38 tienen derecho a:

```text
Al menos 2 domingos libres por mes calendario.
```

Validación:

```pseudo
si domingos_libres_mes < 2:
    ERROR
```

---

# 10. Feriados Trabajados

Si el trabajador trabaja un feriado:

```text
Debe recibir un descanso compensatorio.
```

Validación:

```pseudo
si feriado_trabajado:
    exigir_descanso_compensatorio = true
```

---

# 11. Feriados Irrenunciables

Los siguientes feriados poseen restricciones especiales para el comercio:

| Fecha         | Feriado                |
| ------------- | ---------------------- |
| 1 Enero       | Año Nuevo              |
| 1 Mayo        | Día del Trabajador     |
| 18 Septiembre | Independencia Nacional |
| 19 Septiembre | Glorias del Ejército   |
| 25 Diciembre  | Navidad                |

Validación:

```pseudo
si empresa_comercio == true:
    impedir_turnos_en_feriado_irrenunciable
```

---

# 12. Vacaciones (Feriado Legal)

## Derecho mínimo

Después de un año de servicio:

```text
15 días hábiles de vacaciones por año.
```

Equivale aproximadamente a:

```text
3 semanas continuas.
```

No se consideran:

* Sábados
* Domingos
* Feriados

---

# 13. Control de Vacaciones

Validación:

```pseudo
si empleado.en_vacaciones:
    no_generar_turnos
```

---

# 14. Descanso Entre Turnos

Para evitar fatiga laboral:

Recomendación operacional:

```text
11 horas mínimas entre el término de un turno y el inicio del siguiente.
```

Ejemplo inválido:

```text
Salida: 23:00
Entrada: 06:00
```

Validación:

```pseudo
si horas_descanso < 11:
    ERROR
```

---

# 15. Datos que Debe Tener un Empleado

```json
{
  "id": 1,
  "nombre": "Juan Pérez",
  "articulo38": true,
  "horas_semanales_contrato": 42,
  "dias_vacaciones_disponibles": 15,
  "activo": true
}
```

---

# 16. Datos que Debe Tener un Turno

```json
{
  "fecha": "2026-06-15",
  "hora_inicio": "08:00",
  "hora_fin": "17:00",
  "colacion_minutos": 60,
  "es_domingo": false,
  "es_feriado": false
}
```

---

# 17. Validaciones Obligatorias para el Generador de Turnos

Antes de guardar un horario:

```pseudo
VALIDAR:

1. No exceder horas semanales legales.
2. No exceder 10 horas ordinarias diarias.
3. Respetar colación mínima.
4. No programar vacaciones.
5. Controlar horas extra.
6. Generar descansos compensatorios.
7. Verificar domingos libres mínimos.
8. Verificar feriados irrenunciables.
9. Verificar descanso entre turnos.
10. Verificar distribución semanal de 4 a 6 días.
```

---

# 18. Prioridad de Validaciones

Las validaciones deben ejecutarse en este orden:

1. Vacaciones.
2. Feriados irrenunciables.
3. Descanso entre turnos.
4. Horas diarias.
5. Horas semanales.
6. Horas extras.
7. Domingos libres.
8. Descansos compensatorios.
9. Colación.
10. Reglas específicas de la empresa.

Si cualquier validación crítica falla:

```text
NO GENERAR HORARIO
```

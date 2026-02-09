# ⚠️ IMPORTANTE: Rate Limiting Durante Desarrollo

## 🚨 Problema Actual

CoinGecko API tiene un límite de **30 llamadas por minuto** (free tier). Durante el desarrollo, es **MUY FÁCIL** exceder este límite.

---

## ✅ Solución Aplicada

### 1. **Auto-refresh DESHABILITADO**
El auto-refresh está **desactivado por defecto** durante desarrollo para evitar rate limiting.

```typescript
// En app/index.tsx
const { prices, loading, error, refresh } = useCryptoPrice(
  ['BTC', 'ETH'],
  undefined // ← Sin auto-refresh
);
```

### 2. **Debounce en los Hooks**
Los hooks ahora tienen protección contra múltiples fetches:
- ✅ Mínimo 5 segundos entre llamadas de precios
- ✅ Mínimo 3 segundos entre llamadas de historial
- ✅ No permite fetches simultáneos

### 3. **Mensajes de Error Mejorados**
Ahora ves claramente cuando hay rate limiting.

---

## 📱 Cómo Usar la App Durante Desarrollo

### ✅ **HACER:**

1. **Cargar la app una vez**
   - Escanea el QR code
   - Espera a que cargue
   - **NO la recargues** constantemente

2. **Para actualizar precios**
   - Usa **pull-to-refresh** (arrastra hacia abajo)
   - Espera **mínimo 10 segundos** entre refreshes

3. **Para cambiar timeframes/símbolos**
   - Cambia libremente
   - El debounce previene llamadas duplicadas

4. **Si ves error 429**
   - **Espera 60 segundos completos**
   - Cierra y vuelve a abrir Expo Go
   - Vuelve a escanear el QR

### ❌ **NO HACER:**

1. ❌ **NO recargues la app cada 10 segundos**
   - Cada recarga = 2-3 llamadas al API
   - 10 recargas = 20-30 llamadas = BLOQUEADO

2. ❌ **NO uses pull-to-refresh repetidamente**
   - Espera mínimo 10 segundos entre refreshes

3. ❌ **NO cambies de tab/timeframe rápidamente**
   - Cada cambio = 1 llamada al API

4. ❌ **NO trabajes con múltiples instancias**
   - Solo una instancia de Expo Go abierta

---

## 🔧 Comandos Seguros

### Iniciar el servidor
```bash
npm start
```

### Recargar código (sin recargar la app)
```bash
# Presiona 'r' en la terminal
r
```

### Ver logs
```bash
# Los logs aparecen automáticamente en la terminal
# Busca: [useCryptoPrice] o [usePriceHistory]
```

---

## 📊 Límites de la API

### CoinGecko Free Tier
- **30 llamadas/minuto** por IP
- **10,000 llamadas/mes** (aproximadamente)
- Reset cada minuto

### Llamadas por Acción
```
Abrir la app:
- 1 fetch de precios
- 1 fetch de chart
= 2 llamadas ✅

Cambiar timeframe:
- 1 fetch de chart
= 1 llamada ✅

Pull-to-refresh:
- 1 fetch de precios
- 1 fetch de chart (si está visible)
= 2 llamadas ✅

Recargar la app 10 veces:
= 20 llamadas ⚠️

Recargar la app 20 veces:
= 40 llamadas ❌ BLOQUEADO
```

---

## 🎯 Flujo de Trabajo Recomendado

### Durante Desarrollo UI
```bash
# 1. Inicia el servidor
npm start

# 2. Escanea QR code

# 3. Trabaja en el código

# 4. Guarda archivo (auto-reload suave)

# 5. Si necesitas reload completo:
#    - Presiona 'r' en terminal
#    - O espera 30 segundos y usa pull-to-refresh
```

### Durante Testing de API
```bash
# 1. Haz 1 cambio

# 2. Guarda y reload

# 3. Prueba la funcionalidad

# 4. ESPERA 10-15 segundos

# 5. Repite
```

---

## 🔮 Para Producción

Cuando estés listo para producción, **habilita el auto-refresh**:

```typescript
// En app/index.tsx, cambia:
const { prices, loading, error, refresh } = useCryptoPrice(
  ['BTC', 'ETH'],
  REFRESH_INTERVALS['5m'] // ← Habilitar auto-refresh (10 min)
);
```

En producción:
- ✅ 10 minutos entre refreshes automáticos
- ✅ Usuario controla pull-to-refresh
- ✅ Muy por debajo del límite de 30/min

---

## 🆘 Si Quedas Bloqueado

### Método 1: Esperar
```bash
# 1. Para el servidor Expo
Ctrl+C

# 2. Espera 60 segundos completos
#    (CoinGecko resetea el límite cada minuto)

# 3. Reinicia
npm start

# 4. Escanea QR nuevamente
```

### Método 2: Cambiar de Red
```bash
# Si tienes datos móviles:
# 1. Desconecta del WiFi
# 2. Usa datos móviles
# 3. Nueva IP = sin rate limit
```

### Método 3: Usar Mock Data (Avanzado)
Ver archivo `RATE_LIMITING.md` para implementar datos de prueba.

---

## 📝 Checklist Antes de Desarrollar

- [ ] Tengo `npm start` corriendo
- [ ] Solo una instancia de Expo Go abierta
- [ ] Entiendo que cada recarga = 2-3 llamadas
- [ ] Esperaré 10+ segundos entre refreshes
- [ ] Si veo error 429, esperaré 60 segundos
- [ ] No recargaré la app constantemente

---

## ✨ Resumen

| Acción | Llamadas API | Seguro? |
|--------|--------------|---------|
| Abrir app | 2 | ✅ Sí |
| Pull-to-refresh | 2 | ✅ Sí (cada 10+ seg) |
| Cambiar timeframe | 1 | ✅ Sí |
| Cambiar símbolo | 1 | ✅ Sí |
| Auto-refresh | 0 | ✅ Deshabilitado |
| Recargar app 5x | 10 | ⚠️ Cuidado |
| Recargar app 15x | 30 | ❌ Bloqueado |

---

**REGLA DE ORO: Si no ves cambios visuales, espera antes de recargar. El Metro bundler hace hot-reload automático en la mayoría de casos.**

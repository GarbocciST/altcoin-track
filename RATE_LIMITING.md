# 🚫 Solución al Error 429 (Rate Limiting)

## ¿Qué es el Error 429?

El error **429 "Too Many Requests"** ocurre cuando excedes el límite de llamadas permitidas por FreeCryptoAPI.

### Límites de FreeCryptoAPI
- **Free Tier**: Límite generoso (consulta tu dashboard)
- **Requiere API key** (gratis)
- Se cuenta por API key, no por IP

---

## ✅ Protecciones Implementadas

### 1. **Debouncing Automático**

La app tiene protección incorporada para evitar llamadas excesivas:

```typescript
// useCryptoPrice.ts - Debouncing de 5 segundos
const lastFetch = useRef<number>(0);
const MIN_FETCH_INTERVAL = 5000;

// usePriceHistory.ts - Debouncing de 3 segundos
const lastFetchRef = useRef<number>(0);
const MIN_FETCH_INTERVAL = 3000;
```

### 2. **Auto-refresh Deshabilitado por Defecto**

El auto-refresh está **desactivado** para prevenir rate limiting:

```typescript
// app/index.tsx
const refreshInterval = undefined; // No auto-refresh!
```

### 3. **Manejo de Errores Mejorado**

```typescript
if (response.status === 429) {
  throw new Error('Rate limit exceeded. Please wait a moment and try again.');
}

if (response.status === 401) {
  throw new Error('Invalid API key. Please check your FreeCryptoAPI configuration.');
}
```

---

## 🛡️ Cómo Evitar Rate Limiting

### Durante Desarrollo

1. **No recargues la app constantemente**
   - Cada recarga = 2-3 llamadas al API (precios + charts)
   - El debouncing automático ayuda pero no lo abuses

2. **Usa Pull-to-Refresh con moderación**
   - Espera que termine antes de volver a usarlo
   - Hay un debounce de 5s que previene llamadas rápidas

3. **Si ves el error 429:**
   ```bash
   # Espera 1-2 minutos
   # El debouncing normalmente previene esto
   # Si persiste, verifica tu cuota de API en FreeCryptoAPI dashboard
   ```

### En Producción

El auto-refresh está **desactivado**:
- **Dashboard**: Solo actualiza con pull-to-refresh (manual)
- **Background tasks**: Cada 15 minutos (solo en development builds)
- **Debouncing**: 5s para precios, 3s para charts

---

## 📊 Ventajas de FreeCryptoAPI

### Mejor que CoinGecko
```
CoinGecko Free:
- 30 llamadas/minuto ❌ Muy limitado
- Sin API key
- Rate limit por IP (afecta otros proyectos)

FreeCryptoAPI Free:
- Límites más generosos ✅
- API key personal (control individual)
- Mejor para desarrollo
- Datos OHLC de mejor calidad
```

---

## 🔧 Configuración de API Key

### Obtener tu API Key Gratis

1. Visita [https://freecryptoapi.com](https://freecryptoapi.com)
2. Crea una cuenta gratuita
3. Ve a tu dashboard y copia tu API key
4. Configúrala en el proyecto:

```bash
# .env
FREECRYPTO_API_KEY=tu_api_key_aqui
```

```typescript
// src/utils/constants.ts
export const FREECRYPTO_API_KEY = 'tu_api_key_aqui';
```

---

## 🔧 Soluciones Adicionales

### Opción 1: Usar Datos de Prueba (Desarrollo)

Crea un archivo `src/services/mockData.ts`:

```typescript
export const MOCK_PRICES = {
  BTC: { price: 45000, change24h: 2.5 },
  ETH: { price: 3000, change24h: -1.2 },
};

export const USE_MOCK_DATA = __DEV__; // true en desarrollo
```

Y en `cryptoApi.ts`:

```typescript
import { USE_MOCK_DATA, MOCK_PRICES } from './mockData';

export const fetchCurrentPrices = async () => {
  if (USE_MOCK_DATA) {
    // Retorna datos mock en desarrollo
    return transformMockData(MOCK_PRICES);
  }
  
  // Código real de la API...
};
```

> **Nota**: La app ya tiene debouncing incorporado que hace innecesario el mock data en la mayoría de casos.

---

## 🎯 Recomendaciones

**Durante Desarrollo:**
1. ✅ Confía en el debouncing automático (5s para precios, 3s para charts)
2. ✅ Auto-refresh está DESHABILITADO por defecto
3. ✅ Usa pull-to-refresh con moderación
4. ✅ Si ves error 429, espera 1-2 minutos

**En Producción:**
- ✅ Auto-refresh deshabilitado = usuario controla las actualizaciones
- ✅ Background tasks solo en development builds (no en Expo Go)
- ✅ Debouncing previene spam de llamadas
- ✅ Cada usuario tiene su propia API key (sin conflictos)

---

## 🐛 Si Sigues Viendo el Error

```bash
# 1. Verifica tu API key
# Asegúrate que es válida en https://freecryptoapi.com/dashboard

# 2. Revisa tu cuota
# Chequea cuántas llamadas has hecho vs tu límite

# 3. Espera unos minutos
# El rate limit se resetea automáticamente

# 4. Reinicia el servidor
npm start
```

---

## 📚 Referencias

- [FreeCryptoAPI Documentation](https://freecryptoapi.com/docs)
- [FreeCryptoAPI Rate Limits](https://freecryptoapi.com/pricing)
- Código de debouncing: `src/hooks/useCryptoPrice.ts` y `src/hooks/usePriceHistory.ts`

---

## ✨ Resumen

- ✅ **Arreglado**: Intervalos aumentados a 10 minutos
- ✅ **Arreglado**: Mensajes de error más claros
- ✅ **Recomendación**: Recarga con moderación en desarrollo
- ✅ **Producción**: No tendrá problemas con los intervalos actuales

**El error 429 es normal durante desarrollo intensivo. Con los cambios aplicados, no deberías verlo en uso normal.**

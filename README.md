# Mercados en vivo

Panel a pantalla completa con Bitcoin (USD), oro, S&P 500 y Alphabet (GOOGL) en tiempo real.

- **Bitcoin**: WebSocket de Coinbase (BTC-USD), tick a tick. Si falla, cambia a Binance (BTCUSDT). Variación sobre 24 h.
- **Oro, S&P 500, GOOGL**: función serverless `/api/quotes` que consulta Yahoo Finance cada 5 s. Variación sobre el cierre anterior.

Sin dependencias ni build: un `index.html` estático y una función en `api/`.

## Despliegue

1. Crea un repo vacío en GitHub (p. ej. `mercados-live`) y sube estos archivos:
   ```bash
   git init && git add . && git commit -m "Mercados en vivo"
   git branch -M main
   git remote add origin https://github.com/Vickenbauer/mercados-live.git
   git push -u origin main
   ```
2. En Vercel: **Add New → Project → Import** el repo. Framework preset: **Other**. Deploy.
3. Abre la URL en el PC, pulsa **Pantalla completa** y **Pantalla siempre encendida**.

Para tenerlo como ventana propia en Windows: en Chrome/Edge, menú ⋮ → *Enviar, guardar y compartir* → *Instalar página como aplicación*.

## Notas

- El S&P 500 y GOOGL solo se mueven en sesión regular de EE. UU. (15:30–22:00 hora peninsular); fuera de ese horario el indicador muestra "Mercado cerrado".
- El oro son futuros COMEX (GC=F), que cotizan casi 24 h de domingo noche a viernes.
- Yahoo Finance es una API no oficial; si algún día deja de responder, la tarjeta se queda con el último precio y la cabecera avisa.
- En local, `/api/quotes` solo funciona con `vercel dev`.

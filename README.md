# Backend de rifas — Jhoaldri

Esto es el "cerebro" de la seccion de rifas: no es tu pagina web, es el
programa que vive detras y que tu pagina (y la pagina de prueba incluida)
le va a "hablar" para guardar rifas, participantes, fotos y comprobantes.

## Como encaja cada pieza

```
Tu pagina web (Netlify)  --->  habla por internet con  --->  Este backend (Render)
                                                                   |
                                                    guarda datos en MongoDB Atlas
                                                    guarda fotos en Cloudinary
                                                         |
                                        el codigo de todo esto vive en GitHub
```

- **GitHub** = donde vive el codigo (este proyecto). Render se conecta a tu
  repositorio de GitHub y cada vez que subes un cambio, lo vuelve a publicar solo.
- **MongoDB Atlas** = la base de datos. Aqui se guardan las rifas, los
  participantes, sus numeros y el estado de cada pago.
- **Cloudinary** = donde se guardan las FOTOS: la foto del premio de cada
  rifa, y las capturas de pantalla del Yape/Plin que suben los participantes.
- **Render** = la maquina que mantiene este programa "prendido" las 24
  horas, escuchando pedidos de tu pagina web.

Ninguno de los 4 te cobra nada para empezar (tienen plan gratis), ya te
explique los limites de cada uno antes.

## Lo que necesito que me des/crees para que esto funcione de verdad

1. **Cuenta en MongoDB Atlas** (gratis) → creas un cluster gratuito (M0) →
   copias el "connection string" → me lo pasas (o lo pegas tu mismo en el
   archivo `.env`, variable `MONGODB_URI`).
2. **Cuenta en Cloudinary** (gratis) → en el Dashboard salen 3 datos:
   Cloud Name, API Key, API Secret → van en el `.env`.
3. **Cuenta en GitHub** (gratis, quizas ya tienes) → ahi subimos este
   codigo.
4. **Cuenta en Render** (gratis) → conectas tu cuenta de GitHub → eliges
   este repositorio → Render te va a pedir las mismas variables del `.env`
   (las pegas en su panel, nunca en el codigo).
5. **Un usuario y clave para TI como administrador** (los inventas tu,
   van en `ADMIN_USERNAME` y `ADMIN_PASSWORD`).
6. **Mas adelante, cuando ya estemos armando pagos reales:** tu QR de
   Yape y/o Plin (una foto/captura del QR), y el numero de celular
   asociado, para mostrarlo en la pantalla de pago. Por ahora, para
   probar, NO hace falta — puedes simular subiendo cualquier imagen
   como si fuera el comprobante.

## Como probarlo TU MISMO ahora mismo (sin pagar nada)

1. Instala Node.js en tu computadora (si no lo tienes): nodejs.org
   (descarga la version "LTS").
2. Abre la carpeta de este proyecto en una terminal y corre:
   ```
   npm install
   ```
3. Copia `.env.example` y renombra la copia a `.env`. Rellena los datos
   de MongoDB y Cloudinary (pasos 1 y 2 de arriba).
4. Crea tu usuario admin:
   ```
   npm run seed:admin
   ```
5. Prende el servidor:
   ```
   npm start
   ```
6. Abre tu navegador en `http://localhost:4000` — ahi esta la pagina de
   prueba (`public/index.html`) donde puedes: iniciar sesion como admin,
   crear una rifa de prueba con foto, verla como la veria un visitante,
   registrarte como participante, subir una "captura de pago" (cualquier
   imagen sirve para probar), y aprobarla/rechazarla desde el panel admin.

Si algo falla, el error sale en la terminal donde corriste `npm start` —
mandamelo y lo revisamos.

## Como se sube esto a Internet de verdad (cuando ya probaste que funciona)

1. Subes este codigo a un repositorio de GitHub (puedo ayudarte paso a
   paso cuando llegue el momento).
2. En Render: "New +" → "Web Service" → conectas el repositorio →
   - Build command: `npm install`
   - Start command: `npm start`
   - Agregas las mismas variables del `.env` en la seccion "Environment".
3. Render te da una URL publica (algo como
   `https://rifas-jhoaldri.onrender.com`). Esa URL es la que tu pagina
   web (en Netlify) va a usar para hablarle a este backend.
4. Me avisas esa URL y actualizamos tu pagina para que se conecte ahi.

## Que falta todavia (para que sea el sistema completo del documento)

Esto es un MVP (version minima funcional) que ya cubre: catalogo de
rifas, registro de participantes con numeros, prevencion de numeros
duplicados, subida de comprobante, aprobacion/rechazo por admin, y
sorteo automatico del ganador. Lo que falta para la version completa:

- Pantalla de pago con el QR de Yape/Plin mostrado automaticamente.
- Mensaje de WhatsApp automatico al participante cuando se aprueba su pago.
- Diseño visual que combine con tu pagina actual (esto es puro "motor",
  sin diseño todavia).
- Panel de administracion con mas detalle (editar/borrar rifas, ver
  estadisticas).

Vamos agregando esto por partes, como con el resto de la pagina.

**Recordatorio:** antes de cobrar dinero real con esto, resuelve primero
la parte legal/tributaria que conversamos (MINCETUR/INDECOPI/SUNAT). Como
herramienta de prueba no hay ningun problema en usarlo.

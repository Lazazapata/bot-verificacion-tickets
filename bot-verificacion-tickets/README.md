# Bot de Verificación + Tickets

Bot de Discord para el servidor principal, con dos funciones:

- **Verificación**: comando `/configurar-verificacion` publica un mensaje con un
  botón "✅ Verificarme". Al tocarlo, el miembro recibe automáticamente un rol
  (por ejemplo "Verificado") que le da acceso al resto del servidor.
- **Tickets**: comando `/configurar-tickets` publica un mensaje con un botón
  "🎫 Abrir Ticket". Al tocarlo, el usuario elige un motivo (Soporte, Reportar
  jugador, Consulta, Otro) de un menú, y se crea automáticamente un canal
  privado solo visible para esa persona y el staff. Cada motivo crea su canal
  en su propia categoría de Discord, así quedan separados por tipo (por
  ejemplo, todos los "Soporte" en una categoría, todos los "Reportar jugador"
  en otra). Adentro de cada ticket hay un botón "🔒 Cerrar Ticket" para
  archivarlo cuando termina.

## 1. Crear la aplicación del bot

1. Andá a https://discord.com/developers/applications → **New Application**. Ponele un nombre (ej. "Verificación y Tickets").
2. Menú izquierdo → **Bot** → **Reset Token** → copiá el token y guardalo (solo se ve una vez). Es tu `DISCORD_TOKEN`.
3. Menú izquierdo → **General Information** → copiá el **Application ID** → es tu `CLIENT_ID`.

## 2. Invitar el bot a tu servidor

1. Menú izquierdo → **OAuth2** → **URL Generator**.
2. En **Scopes**, marcá `bot` y `applications.commands`.
3. En **Bot Permissions**, marcá:
   - Manage Roles (para asignar el rol de verificado)
   - Manage Channels (para crear los canales de tickets)
   - Send Messages
   - Embed Links
   - Read Message History
   - Use Slash Commands
4. Copiá la URL generada, abrila en el navegador, y elegí tu servidor principal para invitarlo.

**Importante:** en Configuración del servidor → Roles, el rol del bot tiene que
quedar **por encima** del rol "Verificado" (y de cualquier rol que el bot
necesite poder gestionar), si no, Discord no lo deja.

## 3. Preparar el servidor

- Creá un rol llamado, por ejemplo, **"Verificado"** (el que se le da a quien se verifica). Copiá su ID → `VERIFIED_ROLE_ID`.
- Creá o usá tu rol de **staff/moderación**. Copiá su ID → `STAFF_ROLE_ID`.
- Creá **4 categorías** de canales, una por cada motivo, por ejemplo:
  **"SOPORTE"**, **"REPORTES"**, **"DUDAS"**, **"OTROS"** (clic derecho en el
  panel de canales → Crear categoría). Copiá el ID de cada una (clic derecho
  sobre la categoría → Copiar ID) → `TICKET_CATEGORY_SOPORTE_ID`,
  `TICKET_CATEGORY_REPORTAR_ID`, `TICKET_CATEGORY_CONSULTA_ID`,
  `TICKET_CATEGORY_OTRO_ID` respectivamente.
- Copiá también el ID de tu servidor → `GUILD_ID`.

**Importante:** el bot también necesita que su rol esté por encima en la
jerarquía para poder ver/crear canales dentro de esas categorías si son
privadas — mismo motivo que con el rol "Verificado".

(Necesitás el Modo Desarrollador activado en Discord para copiar IDs: Configuración de Usuario → Desarrollador.)

## 4. Configurar el proyecto

```bash
cp .env.example .env
```

Completá:

```
DISCORD_TOKEN=el_token_del_paso_1
CLIENT_ID=el_application_id_del_paso_1
GUILD_ID=el_id_de_tu_servidor
VERIFIED_ROLE_ID=el_id_del_rol_verificado
STAFF_ROLE_ID=el_id_del_rol_de_staff
TICKET_CATEGORY_SOPORTE_ID=el_id_de_la_categoria_soporte
TICKET_CATEGORY_REPORTAR_ID=el_id_de_la_categoria_reportes
TICKET_CATEGORY_CONSULTA_ID=el_id_de_la_categoria_dudas
TICKET_CATEGORY_OTRO_ID=el_id_de_la_categoria_otros
```

## 5. Correr el bot

```bash
npm install
npm start
```

Los comandos `/configurar-verificacion` y `/configurar-tickets` se registran
solos al arrancar, no hace falta ningún paso extra.

## 6. Usarlo

- En el canal de bienvenida, escribí `/configurar-verificacion` una vez.
- En el canal de soporte, escribí `/configurar-tickets` una vez.

## Mantenerlo corriendo 24/7 (Railway)

Mismo proceso que el otro bot:

1. Subí este proyecto a un repositorio nuevo en GitHub (arrastrando la carpeta completa, sin `.env`).
2. En Railway: **New Project** → **Deploy from GitHub repo** → elegí el repo.
3. En **Settings → Root Directory**, poné `/bot-verificacion-tickets` si la carpeta quedó anidada así en el repo (fijate el nombre real de la carpeta después de subir).
4. En **Variables**, cargá `DISCORD_TOKEN`, `CLIENT_ID`, `GUILD_ID`, `VERIFIED_ROLE_ID`, `STAFF_ROLE_ID`, y las 4 categorías (`TICKET_CATEGORY_SOPORTE_ID`, `TICKET_CATEGORY_REPORTAR_ID`, `TICKET_CATEGORY_CONSULTA_ID`, `TICKET_CATEGORY_OTRO_ID`).
5. Deploy, y esperá a que diga "Online".

## Personalizar

Los textos de los mensajes y las opciones del menú de tickets (motivos) están
en `config.js` — se puede editar sin tocar el resto del código.

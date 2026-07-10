// Configuración editable del bot de Verificación + Tickets.
require('dotenv').config();

module.exports = {
  token: process.env.DISCORD_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID,
  verifiedRoleId: process.env.VERIFIED_ROLE_ID,
  staffRoleId: process.env.STAFF_ROLE_ID,
  ticketCategoryId: process.env.TICKET_CATEGORY_ID,

  // Textos del mensaje de verificación
  tituloVerificacion: 'Verificación',
  descripcionVerificacion:
    'Para acceder al resto del servidor, hacé clic en el botón de abajo. ¡Bienvenido/a!',

  // Textos del mensaje de tickets
  tituloTickets: 'Soporte - Abrir Ticket',
  descripcionTickets:
    'Si necesitás ayuda, querés hacer una consulta o reportar algo, tocá el botón de abajo y elegí el motivo.',

  // Motivos disponibles en el menú de tickets
  motivosTicket: [
    { id: 'soporte', label: 'Soporte', emoji: '🛠️', descripcion: 'Ayuda técnica o problemas en el servidor' },
    { id: 'reportar', label: 'Reportar jugador', emoji: '🚨', descripcion: 'Denunciar a otro jugador' },
    { id: 'consulta', label: 'Consulta', emoji: '❓', descripcion: 'Preguntas generales' },
    { id: 'otro', label: 'Otro', emoji: '📋', descripcion: 'Cualquier otro motivo' },
  ],

  colorPendiente: 0x2b2d31,
};

const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require('discord.js');
const config = require('../config');

module.exports = {
  name: 'configurar-tickets',

  async execute(interaction) {
    if (!config.ticketCategoryId) {
      await interaction.reply({
        content:
          'Falta configurar TICKET_CATEGORY_ID en las variables de entorno del bot. Avisale a un admin.',
        ephemeral: true,
      });
      return;
    }

    const embed = new EmbedBuilder()
      .setTitle(config.tituloTickets)
      .setDescription(config.descripcionTickets)
      .setColor(config.colorPendiente);

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('tickets_abrir')
        .setLabel('Abrir Ticket')
        .setEmoji('🎫')
        .setStyle(ButtonStyle.Primary),
    );

    await interaction.channel.send({ embeds: [embed], components: [row] });
    await interaction.reply({
      content: 'Listo, publiqué el mensaje de tickets en este canal.',
      ephemeral: true,
    });
  },
};

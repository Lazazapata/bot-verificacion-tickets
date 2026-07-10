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
    const motivosSinCategoria = config.motivosTicket.filter((m) => !m.categoryId);
    if (motivosSinCategoria.length > 0) {
      const nombres = motivosSinCategoria.map((m) => m.label).join(', ');
      await interaction.reply({
        content: `Falta configurar la categoría de Discord para: ${nombres}. Revisá las variables TICKET_CATEGORY_*_ID. Avisale a un admin.`,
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

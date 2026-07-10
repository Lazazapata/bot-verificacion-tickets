const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require('discord.js');
const config = require('../config');

module.exports = {
  name: 'configurar-verificacion',

  async execute(interaction) {
    if (!config.verifiedRoleId) {
      await interaction.reply({
        content:
          'Falta configurar VERIFIED_ROLE_ID en las variables de entorno del bot. Avisale a un admin.',
        ephemeral: true,
      });
      return;
    }

    const embed = new EmbedBuilder()
      .setTitle(config.tituloVerificacion)
      .setDescription(config.descripcionVerificacion)
      .setColor(config.colorPendiente);

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setCustomId('verificacion_verificarme')
        .setLabel('Verificarme')
        .setEmoji('✅')
        .setStyle(ButtonStyle.Success),
    );

    await interaction.channel.send({ embeds: [embed], components: [row] });
    await interaction.reply({
      content: 'Listo, publiqué el mensaje de verificación en este canal.',
      ephemeral: true,
    });
  },
};

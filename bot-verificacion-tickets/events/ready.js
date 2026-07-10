const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const config = require('../config');

const commands = [
  new SlashCommandBuilder()
    .setName('configurar-verificacion')
    .setDescription('Publica el mensaje de verificación en este canal (solo staff)')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles)
    .toJSON(),
  new SlashCommandBuilder()
    .setName('configurar-tickets')
    .setDescription('Publica el mensaje para abrir tickets en este canal (solo staff)')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageChannels)
    .toJSON(),
];

module.exports = {
  name: 'ready',
  once: true,
  async execute(client) {
    console.log(`Bot conectado como ${client.user.tag}`);

    try {
      if (config.guildId) {
        const guild = await client.guilds.fetch(config.guildId);
        await guild.commands.set(commands);
        console.log(`Comandos registrados en el servidor ${config.guildId}.`);
      } else {
        await client.application.commands.set(commands);
        console.log('Comandos registrados globalmente (puede tardar hasta 1h en aparecer).');
      }
    } catch (error) {
      console.error('No se pudieron registrar los comandos automáticamente:', error);
    }
  },
};

// Registra los slash commands en tu servidor (o globalmente).
// No es obligatorio correrlo: el bot ya se auto-registra al arrancar (ver events/ready.js).
const { REST, Routes, SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
const config = require('./config');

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

const rest = new REST({ version: '10' }).setToken(config.token);

(async () => {
  try {
    if (!config.token || !config.clientId) {
      console.error('Falta DISCORD_TOKEN o CLIENT_ID en tu archivo .env');
      process.exit(1);
    }

    console.log('Registrando slash commands...');

    if (config.guildId) {
      await rest.put(Routes.applicationGuildCommands(config.clientId, config.guildId), { body: commands });
      console.log(`Comandos registrados en el servidor ${config.guildId}.`);
    } else {
      await rest.put(Routes.applicationCommands(config.clientId), { body: commands });
      console.log('Comandos registrados globalmente (puede tardar hasta 1h en aparecer).');
    }
  } catch (error) {
    console.error('Error registrando comandos:', error);
  }
})();

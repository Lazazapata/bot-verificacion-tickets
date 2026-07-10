const {
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  StringSelectMenuBuilder,
  EmbedBuilder,
  ChannelType,
  PermissionFlagsBits,
} = require('discord.js');
const config = require('../config');

function nombreCanalTicket(usuario, motivoId) {
  const base = usuario.username.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 20) || 'usuario';
  return `ticket-${base}-${motivoId}`.slice(0, 90);
}

module.exports = {
  name: 'interactionCreate',

  async execute(interaction, client) {
    try {
      // 1) Slash commands
      if (interaction.isChatInputCommand()) {
        const command = client.commands.get(interaction.commandName);
        if (!command) return;
        await command.execute(interaction);
        return;
      }

      // 2) Click en "Verificarme"
      if (interaction.isButton() && interaction.customId === 'verificacion_verificarme') {
        if (!config.verifiedRoleId) {
          await interaction.reply({
            content: 'Falta configurar VERIFIED_ROLE_ID en las variables de entorno. Avisale a un admin.',
            ephemeral: true,
          });
          return;
        }

        if (interaction.member.roles.cache.has(config.verifiedRoleId)) {
          await interaction.reply({ content: 'Ya estás verificado. ¡Bienvenido/a!', ephemeral: true });
          return;
        }

        try {
          await interaction.member.roles.add(config.verifiedRoleId);
          await interaction.reply({
            content: '¡Listo, quedaste verificado! Ya tenés acceso al resto del servidor.',
            ephemeral: true,
          });
        } catch (error) {
          console.error('No se pudo asignar el rol de verificado:', error);
          await interaction.reply({
            content:
              'No pude asignarte el rol (puede que el bot no tenga permiso, o que su rol esté por debajo del rol de verificado). Avisale a un admin.',
            ephemeral: true,
          });
        }
        return;
      }

      // 3) Click en "Abrir Ticket" -> mostrar menú de motivos
      if (interaction.isButton() && interaction.customId === 'tickets_abrir') {
        const menu = new StringSelectMenuBuilder()
          .setCustomId('tickets_motivo')
          .setPlaceholder('Elegí el motivo del ticket')
          .addOptions(
            config.motivosTicket.map((motivo) => ({
              label: motivo.label,
              value: motivo.id,
              description: motivo.descripcion,
              emoji: motivo.emoji,
            })),
          );

        await interaction.reply({
          content: '¿Cuál es el motivo de tu ticket?',
          components: [new ActionRowBuilder().addComponents(menu)],
          ephemeral: true,
        });
        return;
      }

      // 4) Se eligió un motivo -> crear el canal del ticket
      if (interaction.isStringSelectMenu() && interaction.customId === 'tickets_motivo') {
        if (!config.ticketCategoryId) {
          await interaction.update({
            content: 'Falta configurar TICKET_CATEGORY_ID en las variables de entorno. Avisale a un admin.',
            components: [],
          });
          return;
        }

        const motivoId = interaction.values[0];
        const motivo = config.motivosTicket.find((m) => m.id === motivoId);

        // Evitar tickets duplicados: buscar uno ya abierto de este usuario en la categoría
        const yaAbierto = interaction.guild.channels.cache.find(
          (canal) =>
            canal.parentId === config.ticketCategoryId &&
            canal.topic === `ticket-owner:${interaction.user.id}`,
        );
        if (yaAbierto) {
          await interaction.update({
            content: `Ya tenés un ticket abierto: ${yaAbierto}`,
            components: [],
          });
          return;
        }

        const permissionOverwrites = [
          {
            id: interaction.guild.roles.everyone.id,
            deny: [PermissionFlagsBits.ViewChannel],
          },
          {
            id: interaction.user.id,
            allow: [
              PermissionFlagsBits.ViewChannel,
              PermissionFlagsBits.SendMessages,
              PermissionFlagsBits.ReadMessageHistory,
            ],
          },
          {
            id: client.user.id,
            allow: [
              PermissionFlagsBits.ViewChannel,
              PermissionFlagsBits.SendMessages,
              PermissionFlagsBits.ReadMessageHistory,
              PermissionFlagsBits.ManageChannels,
            ],
          },
        ];

        if (config.staffRoleId) {
          permissionOverwrites.push({
            id: config.staffRoleId,
            allow: [
              PermissionFlagsBits.ViewChannel,
              PermissionFlagsBits.SendMessages,
              PermissionFlagsBits.ReadMessageHistory,
            ],
          });
        }

        const canalTicket = await interaction.guild.channels.create({
          name: nombreCanalTicket(interaction.user, motivoId),
          type: ChannelType.GuildText,
          parent: config.ticketCategoryId,
          topic: `ticket-owner:${interaction.user.id}`,
          permissionOverwrites,
        });

        const embed = new EmbedBuilder()
          .setTitle(`Ticket - ${motivo ? motivo.label : 'Consulta'}`)
          .setDescription(
            `Hola ${interaction.user}, contanos en qué te podemos ayudar. El staff va a responder acá.`,
          )
          .setColor(config.colorPendiente);

        const rowCerrar = new ActionRowBuilder().addComponents(
          new ButtonBuilder()
            .setCustomId('tickets_cerrar')
            .setLabel('Cerrar Ticket')
            .setEmoji('🔒')
            .setStyle(ButtonStyle.Danger),
        );

        await canalTicket.send({
          content: `${interaction.user}${config.staffRoleId ? ` <@&${config.staffRoleId}>` : ''}`,
          embeds: [embed],
          components: [rowCerrar],
        });

        await interaction.update({
          content: `¡Listo! Tu ticket se creó acá: ${canalTicket}`,
          components: [],
        });
        return;
      }

      // 5) Click en "Cerrar Ticket"
      if (interaction.isButton() && interaction.customId === 'tickets_cerrar') {
        const esStaff = config.staffRoleId && interaction.member.roles.cache.has(config.staffRoleId);
        const esDueno = interaction.channel.topic === `ticket-owner:${interaction.user.id}`;

        if (!esStaff && !esDueno) {
          await interaction.reply({
            content: 'Solo el staff o quien abrió el ticket puede cerrarlo.',
            ephemeral: true,
          });
          return;
        }

        await interaction.reply('Cerrando este ticket en 5 segundos...');
        setTimeout(() => {
          interaction.channel.delete().catch(() => null);
        }, 5000);
        return;
      }
    } catch (error) {
      console.error('Error manejando interacción:', error);
      if (interaction.isRepliable() && !interaction.replied && !interaction.deferred) {
        await interaction.reply({ content: 'Ocurrió un error inesperado.', ephemeral: true }).catch(() => null);
      }
    }
  },
};

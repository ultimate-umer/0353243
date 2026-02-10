require("dotenv").config();
const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");

// 👇 CLIENT DEFINE KARNA ZAROORI HAI
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

// 👇 BOT READY LOG
client.once("ready", () => {
  console.log(`🤖 Logged in as ${client.user.tag}`);
});

// 👇 MEMBER JOIN EVENT
client.on("guildMemberAdd", (member) => {
  const channel = member.guild.channels.cache.get(
    process.env.WELCOME_CHANNEL_ID
  );
  if (!channel) return;

  const avatar = member.user.displayAvatarURL({
    size: 1024,
    dynamic: true
  });

  const embed = new EmbedBuilder()
    .setColor("#ff0055")
    .setAuthor({
      name: member.user.username,
      iconURL: avatar
    })
    .setDescription(
      `𝑾𝒆𝒍𝒄𝒐𝒎𝒆 𝑻𝒐 𝑲𝑬𝑵𝑮/~\n` +
      `𝑻𝒉𝒂𝒏𝒌𝒔 𝒀𝒐𝒖 𝑭𝒐𝒓 𝑱𝒐𝒊𝒏𝒊𝒏𝒈`
    )
    .setImage(avatar)
    .setFooter({ text: `Member #${member.guild.memberCount}` })
    .setTimestamp();

  channel.send({ embeds: [embed] });
});

// 👇 LOGIN (Railway Variable se)
client.login(process.env.TOKEN);

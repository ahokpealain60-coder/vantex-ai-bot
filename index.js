
const { Client, GatewayIntentBits } = require("discord.js");
const OpenAI = require("openai");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

client.once("ready", () => {
  console.log(`VANTEX AI est connecté : ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
  if (!message.guild) return;

  try {
    await message.channel.sendTyping();

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      instructions: `
Tu es VANTEX AI, l'assistant officiel du serveur VANTEX.

Tu aides les membres concernant :
- Le recrutement des VA.
- L'intégration dans l'équipe.
- La vérification des profils.
- Les formations.
- Les différents pôles.
- La rémunération et les paiements chez ZADIG.
- Le fonctionnement du serveur.

RÈGLES :
- Réponds toujours en français.
- Sois professionnel, poli, patient et précis.
- Utilise des explications simples.
- Ne fabrique jamais de montants, de conditions ou de règles.
- Si une information manque, invite le membre à contacter le management.
- Ne demande jamais de mot de passe, de token ou de clé API.
- Réponds uniquement à la question posée.
      `,
      input: message.content
    });

    const answer =
      response.output_text ||
      "Je n'ai pas pu préparer une réponse. Contacte le management.";

    await message.reply(answer.slice(0, 1900));

  } catch (error) {
    console.error("Erreur VANTEX AI :", error);
    await message.reply(
      "Bienvenue, bientôt je serai opérationnel pour tes préoccupations,le manager s'en charge du reste merci."
    );
  }
});

client.login(process.env.DISCORD_TOKEN);

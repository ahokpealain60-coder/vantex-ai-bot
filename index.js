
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

  // Le bot répond uniquement dans le salon questions
  if (message.channel.name !== "questions") return;

  try {
    await message.channel.sendTyping();

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      instructions: `Tu es VANTEX AI, l'assistant officiel du serveur VANTEX.
Tu aides les VA concernant le recrutement, l'intégration,
la vérification, les formations et la rémunération chez ZADIG.
Réponds toujours en français, avec des explications simples
et professionnelles. Ne fabrique jamais de montants ou de règles.
Si tu ne connais pas une information, oriente le VA vers le management.`,
      input: message.content
    });

    const answer = response.output_text || "Je n'ai pas pu préparer une réponse. Contacte le management.";

    await message.reply(answer.slice(0, 1900));

  } catch (error) {
    console.error(error);
    await message.reply("Désolé, je rencontre un problème technique. Réessaie plus tard.");
  }
});

client.login(process.env.DISCORD_TOKEN);

const MESSAGE_TEXT = "Hello! 👋";

function readRequiredEnv(name) {
  const raw = process.env[name];
  if (!raw || !raw.trim()) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return raw.trim();
}

async function sendHelloMessage() {
  // Read secrets from step-scoped environment variables only; never log their values.
  const botToken = readRequiredEnv("DISCORD_BOT_TOKEN");
  const channelId = readRequiredEnv("DISCORD_CHANNEL_ID");

  const endpoint = `https://discord.com/api/v10/channels/${encodeURIComponent(channelId)}/messages`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bot ${botToken}`,
      "Content-Type": "application/json",
      "User-Agent": "DiscordHelloButton (https://github.com/BotTime63/discord-hello-button-101.1, 1.0.0)"
    },
    body: JSON.stringify({
      content: MESSAGE_TEXT
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Discord API returned ${response.status} ${response.statusText}: ${errorText}`);
  }

  const createdMessage = await response.json();
  console.log(`Sent "${MESSAGE_TEXT}" to Discord (message id: ${createdMessage.id}).`);
}

sendHelloMessage().catch((err) => {
  console.error(`Failed to send Discord message: ${err.message}`);
  process.exit(1);
});

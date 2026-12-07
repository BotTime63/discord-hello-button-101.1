const MESSAGE_TEXT = "Hello! 👋";

function readRequiredEnv(name) {
  const value = process.env[name];
  if (!value || !value.trim()) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value.trim();
}

async function main() {
  const token = readRequiredEnv("DISCORD_BOT_TOKEN");
  const channelId = readRequiredEnv("DISCORD_CHANNEL_ID");

  const url = `https://discord.com/api/v10/channels/${encodeURIComponent(channelId)}/messages`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bot ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "DiscordHelloButton (https://github.com/BotTime63/discord-hello-button-101.1, 1.0.0)"
    },
    body: JSON.stringify({ content: MESSAGE_TEXT })
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Discord API ${res.status}: ${body}`);
  }

  const msg = await res.json();
  console.log(`Sent "${MESSAGE_TEXT}" (id: ${msg.id})`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});

const token = process.env.DISCORD_BOT_TOKEN;
const channelId = process.env.DISCORD_CHANNEL_ID;
const messageContent = "Hello! 👋";

if (!token || !token.trim()) {
  console.error("Missing DISCORD_BOT_TOKEN environment variable.");
  process.exit(1);
}

if (!channelId || !channelId.trim()) {
  console.error("Missing DISCORD_CHANNEL_ID environment variable.");
  process.exit(1);
}

const cleanChannelId = channelId.trim();
const url = `https://discord.com/api/v10/channels/${encodeURIComponent(cleanChannelId)}/messages`;

async function sendHello() {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bot ${token.trim()}`,
      "Content-Type": "application/json",
      "User-Agent": "DiscordBot (https://github.com/BotTime63/discord-hello-button-101.1, 1.0.0)"
    },
    body: JSON.stringify({
      content: messageContent
    })
  });

  if (!response.ok) {
    const errorBody = await response.text();
    console.error(`Discord API request failed (${response.status} ${response.statusText}): ${errorBody}`);
    process.exit(1);
  }

  const data = await response.json();
  console.log(`Sent "${messageContent}" to channel ${cleanChannelId} (message ID: ${data.id}).`);
}

sendHello().catch((err) => {
  console.error("Unexpected error sending Discord message:", err);
  process.exit(1);
});

const token = process.env.DISCORD_BOT_TOKEN;
const channelId = process.env.DISCORD_CHANNEL_ID;
const content = "Hello! 👋";

if (!token || !token.trim()) {
  console.error("Missing DISCORD_BOT_TOKEN secret.");
  process.exit(1);
}

if (!channelId || !channelId.trim()) {
  console.error("Missing DISCORD_CHANNEL_ID secret.");
  process.exit(1);
}

async function run() {
  const cleanChannelId = channelId.trim();
  const res = await fetch(
    `https://discord.com/api/v10/channels/${encodeURIComponent(cleanChannelId)}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bot ${token.trim()}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ content })
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    console.error(`Discord error ${res.status}: ${errText}`);
    process.exit(1);
  }

  const data = await res.json();
  console.log(`Sent "${content}" to channel ${cleanChannelId} (id: ${data.id}).`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

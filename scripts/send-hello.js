const fs = require("node:fs");
const path = require("node:path");

const token = process.env.DISCORD_BOT_TOKEN;
const channelId = process.env.DISCORD_CHANNEL_ID;
const customNote = (process.env.CUSTOM_NOTE || "").trim();
const baseContent = "Hello! 👋";
const discordContent = customNote ? `${baseContent} — ${customNote}` : baseContent;

const logFilePath = path.join(process.cwd(), "data", "log.json");

if (!token || !token.trim()) {
  console.error("Missing DISCORD_BOT_TOKEN secret.");
  process.exit(1);
}

if (!channelId || !channelId.trim()) {
  console.error("Missing DISCORD_CHANNEL_ID secret.");
  process.exit(1);
}

function readLogFile(filePath) {
  if (!fs.existsSync(filePath)) {
    return { lastId: 0, entries: [] };
  }

  const raw = fs.readFileSync(filePath, "utf8").trim();
  if (!raw) {
    return { lastId: 0, entries: [] };
  }

  const parsed = JSON.parse(raw);
  return {
    lastId: Number.isInteger(parsed.lastId) ? parsed.lastId : 0,
    entries: Array.isArray(parsed.entries) ? parsed.entries : []
  };
}

function saveEntry(filePath, note, discordMessageId) {
  const data = readLogFile(filePath);
  const nextId = data.lastId + 1;

  data.lastId = nextId;
  data.entries.push({
    id: nextId,
    text: note,
    discordMessageId,
    timestamp: new Date().toISOString()
  });

  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + "\n", "utf8");
  return nextId;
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
      body: JSON.stringify({ content: discordContent })
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    console.error(`Discord error ${res.status}: ${errText}`);
    process.exit(1);
  }

  const discordData = await res.json();
  const savedId = saveEntry(logFilePath, customNote, discordData.id);

  console.log(
    `Sent "${discordContent}" to channel ${cleanChannelId} (id: ${discordData.id}) and saved entry #${savedId} to ${logFilePath}.`
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

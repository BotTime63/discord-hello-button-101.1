
export default {
  async fetch(request, env) {
    const headers = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers });
    }

    if (request.method !== "POST") {
      return new Response("Method not allowed", {
        status: 405,
        headers
      });
    }

    try {
      const discord = await fetch(
        `https://discord.com/api/v10/channels/${env.DISCORD_CHANNEL_ID}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bot ${env.DISCORD_BOT_TOKEN}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            content: "Hello! 👋"
          })
        }
      );

      if (!discord.ok) {
        return new Response("Discord message failed.", {
          status: 502,
          headers
        });
      }

      return new Response("Hello sent!", {
        headers
      });
    } catch {
      return new Response("Server error.", {
        status: 500,
        headers
      });
    }
  }
};

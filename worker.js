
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
      return new Response("Use POST", {
        status: 405,
        headers
      });
    }

    // Check that Cloudflare received our secrets.
    if (!env.DISCORD_BOT_TOKEN || !env.DISCORD_CHANNEL_ID) {
      return new Response("Missing Discord Worker secrets.", {
        status: 500,
        headers
      });
    }

    try {
      const discord = await fetch(
        `https://discord.com/api/v10/channels/${env.DISCORD_CHANNEL_ID}/messages`,
        {
          method: "POST",
          headers: {
            "Authorization": `Bot ${env.DISCORD_BOT_TOKEN}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            content: "Hello! 👋"
          })
        }
      );

      const result = await discord.text();

      if (!discord.ok) {
        return new Response(
          `Discord API error (${discord.status}): ${result}`,
          {
            status: 502,
            headers
          }
        );
      }

      return new Response("Hello sent successfully!", {
        status: 200,
        headers
      });

    } catch (error) {
      return new Response(`Worker error: ${error.message}`, {
        status: 500,
        headers
      });
    }
  }
};

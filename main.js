export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  
  const { table, items } = req.body;
  
  if (!table || !items) {
    return res.status(400).json({ error: "Missing data" });
  }
  
  const text = `
🧾 ออเดอร์ใหม่
โต๊ะ: ${table}

${items.map(i => `- ${i.name} x${i.qty}`).join("\n")}
`;
  
  const r = await fetch("https://api.line.me/v2/bot/message/broadcast", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.LINE_CHANNEL_TOKEN}`,
    },
    body: JSON.stringify({
      messages: [{ type: "text", text }],
    }),
  });
  
  if (!r.ok) {
    const err = await r.text();
    return res.status(500).json({ error: err });
  }
  
  res.status(200).json({ success: true });
}
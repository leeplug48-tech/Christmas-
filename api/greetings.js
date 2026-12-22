const { MongoClient } = require("mongodb");

let cached = globalThis.__leeTechMongo;

async function getCollection() {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!uri) throw new Error("MONGODB_URI is not configured");
  if (!cached) {
    const client = new MongoClient(uri);
    cached = client.connect().then((connected) => {
      const db = connected.db(process.env.MONGODB_DB || "leetech_christmas");
      return db.collection("greetings");
    });
    globalThis.__leeTechMongo = cached;
  }
  return cached;
}

function clean(value, max) {
  return String(value || "").replace(/[<>]/g, "").trim().slice(0, max);
}

function slugify(value) {
  return clean(value, 60).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50);
}

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method === "OPTIONS") return res.status(204).end();

  try {
    const collection = await getCollection();
    await collection.createIndex({ slug: 1 }, { unique: true });

    if (req.method === "GET") {
      const slug = slugify(req.query && req.query.slug);
      if (!slug) return send(res, 400, { error: "A greeting slug is required." });
      const item = await collection.findOne({ slug }, { projection: { _id: 0, slug: 0 } });
      return item ? send(res, 200, item) : send(res, 404, { error: "Greeting not found." });
    }

    if (req.method === "POST") {
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
      const to = clean(body.to, 60);
      const slug = slugify(to);
      const allowedRoles = ["customer", "member", "friend", "family", "loved-one", "partner", "spouse", "parent", "child", "sibling", "colleague", "mentor", "neighbor", "supporter"];
      const rawRole = clean(body.role, 40);
      const requestedRole = rawRole.toLowerCase();
      const role = requestedRole === "custom" ? "friend" : (allowedRoles.includes(requestedRole) ? requestedRole : (rawRole || "friend"));
      if (!to || !slug) return send(res, 400, { error: "Recipient name is required." });
      const greeting = {
        to,
        from: clean(body.from, 60),
        role,
        note: clean(body.note, 280),
        updatedAt: new Date()
      };
      await collection.updateOne({ slug }, { $set: greeting, $setOnInsert: { createdAt: new Date() } }, { upsert: true });
      return send(res, 200, { slug, url: "/" + slug });
    }

    res.setHeader("Allow", "GET, POST, OPTIONS");
    return send(res, 405, { error: "Method not allowed." });
  } catch (error) {
    console.error("Greeting API error", error);
    return send(res, 500, { error: "Greeting storage is temporarily unavailable." });
  }
};

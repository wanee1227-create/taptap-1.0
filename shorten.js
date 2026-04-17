let db = {};

export default function handler(req, res) {
    if (req.method === "POST") {
        let { url } = req.body;

        if (!url) {
            return res.status(400).json({ error: "URL 없음" });
        }

        if (!url.startsWith("http")) {
            url = "https://" + url;
        }

        const code = Math.random().toString(36).substring(2, 7);

        db[code] = url;

        res.json({ short: `/api/${code}` });
    } else {
        res.status(405).end();
    }
}
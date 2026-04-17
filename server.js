const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const DB_FILE = "db.json";

// DB 읽기
function loadDB() {
    try {
        if (!fs.existsSync(DB_FILE)) return {};
        const data = fs.readFileSync(DB_FILE, "utf-8");
        return data ? JSON.parse(data) : {};
    } catch (e) {
        console.error("DB 오류:", e);
        return {};
    }
}

// DB 저장
function saveDB(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// URL 단축
app.post("/shorten", (req, res) => {
    try {
        let { url } = req.body;

        if (!url) return res.json({ error: "URL 없음" });

        if (!url.startsWith("http")) {
            url = "https://" + url;
        }

        const code = Math.random().toString(36).substring(2, 7);

        const db = loadDB();
        db[code] = url;
        saveDB(db);

        res.json({ short: `http://localhost:${PORT}/${code}` });

    } catch (e) {
        console.error("🔥 서버 에러:", e);
        res.status(500).send("서버 에러");
    }
});

// 리다이렉트
app.get("/:code", (req, res) => {
    const db = loadDB();
    const url = db[req.params.code];

    if (url) {
        res.redirect(url);
    } else {
        res.send("❌ 없는 주소임");
    }
});

app.listen(PORT, () => {
    console.log(`🔥 탭탭 서버 실행중: http://localhost:${PORT}`);
});
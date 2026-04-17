const db = {};

export default function handler(req, res) {
    const { code } = req.query;

    const url = db[code];

    if (url) {
        res.redirect(url);
    } else {
        res.status(404).send("없는 주소");
    }
}
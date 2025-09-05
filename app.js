const express = require('express');
const path = require('path');

const app = express();
const PORT = 8080;

// EJS ayarları
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Statik dosyalar
app.use('/resurse', express.static(path.join(__dirname, 'resurse')));

// Ana sayfa
app.get('/', (req, res) => {
    res.render("index", { mesaj: "Salut! Aceasta este pagina principală." });
});

// Örnek: 400 hatası testi
app.get('/trigger400', (req, res, next) => {
    let err = new Error("Bad Request");
    err.status = 400;
    next(err);
});

// Örnek: 403 hatası testi
app.get('/trigger403', (req, res, next) => {
    let err = new Error("Forbidden");
    err.status = 403;
    next(err);
});

// Örnek: 500 hatası testi
app.get('/trigger500', (req, res, next) => {
    let err = new Error("Internal Server Error");
    err.status = 500;
    next(err);
});

// 404 hata yakalayıcı (en sona koy)
app.use((req, res, next) => {
    res.status(404).render("errors/404", { url: req.originalUrl });
});

// Genel hata yakalayıcı
app.use((err, req, res, next) => {
    console.error(err.stack);

    const status = err.status || 500;

    if (status === 400) return res.status(400).render("errors/400");
    if (status === 403) return res.status(403).render("errors/403");
    if (status === 404) return res.status(404).render("errors/404", { url: req.originalUrl });
    res.status(500).render("errors/500");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

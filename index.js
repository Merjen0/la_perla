const express = require('express');
const path = require('path');

const app = express();
const PORT = 8080;

// EJS ayarları
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Statik dosyalar
app.use('/resurse', express.static(path.join(__dirname, 'resurse')));

app.get('/', (req, res) => {
    res.render("index", { mesaj: "Salut! Aceasta este pagina principală." });
});



app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

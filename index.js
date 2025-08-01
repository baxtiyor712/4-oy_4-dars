// json formatdagi 
const express = require('express');
const app = express();

app.use(express.json());

// Boshlang‘ich ma’lumotlar
let hayvonlar = ['it', 'mushuk', 'sher'];
let mevalar = ['olma', 'banan', 'nok'];
let mashinalar = [
    { id: 1, nomi: 'Chevrolet Spark' },
    { id: 2, nomi: 'Kia K5' }
];

// Barcha hayvonlarni olish
app.get('/hayvonlar', (req, res) => {
    res.json(hayvonlar);
});

//  Barcha mevalarni olish
app.get('/mevalar', (req, res) => {
    res.json(mevalar);
});


// Barcha mashinalarni olish
app.get('/mashinalar', (req, res) => {
    res.json(mashinalar);
});

//  Yangi mashina qo‘shish
app.post('/mashinalar', (req, res) => {
    const { nomi } = req.body;
    if (!nomi) {
        return res.status(400).json({ xato: 'Mashina nomini yuboring!' });
    }
    const yangiMashina = {
        id: mashinalar.length + 1,
        nomi
    };
    mashinalar.push(yangiMashina);
    res.status(201).json(yangiMashina);
});

// serverni ishga tushirish
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server ${PORT}-portda ishlayapti`);
});
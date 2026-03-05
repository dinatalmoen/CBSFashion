const express = require('express');
const app = express();
const PORT = 3000;


app.set('view engine', 'ejs');
app.use(express.static('public'));

//Index
app.get('/', (req, res) => {
  res.render('index', { title: "CBS Fashion Society" });
});

app.get('/team', (req, res) => {
    res.render('team', { title: "The Board | CBS Fashion Society" });
});

app.listen(PORT, () => {
  console.log(`Serveren kjører på http://localhost:${PORT}`);
});
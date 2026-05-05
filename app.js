const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();
const cors = require('cors');

const app = express();

app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());
connectDB();

app.use(require('./rotas/rotaCliente'));
app.use(require('./rotas/rotaLoja'));
app.use(require('./rotas/rotaSuco'));


app.get('/', (req, res) => {
    res.json({ msg: "API funcionando" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`porta: ${PORT}`));

module.exports = app;
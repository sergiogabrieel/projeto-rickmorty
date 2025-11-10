const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());

app.get('/api/characters', async (req, res) => {
  try {
    const response = await axios.get('https://rickandmortyapi.com/api/character');
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar personagens' });
  }
});

app.listen(5000, () => console.log('API rodando na porta 5000 🚀'));

import express from 'express';

const app = express();

app.get('/health', (req, res) => {
  // pueden usar directamente res.sendStatus(200) para no tener
  // que mandar basura en el send
  res.status(200).send(1);
})

export default app;
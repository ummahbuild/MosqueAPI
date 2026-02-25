import app from './app.js';

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Mosque API running at http://localhost:${PORT}`);
});

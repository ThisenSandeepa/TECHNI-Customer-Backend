require('dotenv').config();

const app = require('./src/app');
const initFirebase = require('./src/config/firebase');

const PORT = process.env.PORT || 5000;

initFirebase();

app.listen(PORT, () => {
  console.log(`TECHNI Backend running on port ${PORT}`);
});

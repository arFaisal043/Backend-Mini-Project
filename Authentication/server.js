require('dotenv').config();
const app = require('./src/app.js');
const connectDB = require('./src/config/db.js');

connectDB();

const PORT = process.env.PORT || 5173;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})
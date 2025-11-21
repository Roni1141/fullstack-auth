const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const authRoutes = require('./routes/authRoute');
const itemRoutes = require('./routes/itemRoute');
const postRoutes = require('./routes/postRoute');



const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/api/items', itemRoutes);
app.use('/posts', postRoutes);



const PORT = 3000;

sequelize.authenticate()
    .then(() => {
        console.log('Database berhasil Terhubung...');
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.log('Database Tidak Tersambung: ' + err);
    });


const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config_db');
const { Student } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/students', async (req, res) => {
  const students = await Student.findAll({ attributes: ['id','name','roll_no','email','course','year'] });
  res.json(students);
});

const PORT = process.env.PORT || 5000;
sequelize.sync().then(()=>{
  app.listen(PORT, ()=> console.log(`Backend running on ${PORT}`));
}).catch(err=> console.error(err));

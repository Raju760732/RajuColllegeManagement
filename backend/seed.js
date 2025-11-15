const sequelize = require('./config_db');
const { Student } = require('./models');

async function seed(){
  await sequelize.sync({ force: true });
  const demo = [
    { name: 'Asha Rao', roll_no: 'RCM001', email: 'asha@example.com', course: 'BSc Computer Science', year: 2 },
    { name: 'Vikram Singh', roll_no: 'RCM002', email: 'vikram@example.com', course: 'BCom', year: 1 },
    { name: 'Meera Patel', roll_no: 'RCM003', email: 'meera@example.com', course: 'BA English', year: 3 },
    { name: 'Arjun Kumar', roll_no: 'RCM004', email: 'arjun@example.com', course: 'BTech Civil', year: 4 },
    { name: 'Sneha Das', roll_no: 'RCM005', email: 'sneha@example.com', course: 'BSc Maths', year: 2 }
  ];
  await Promise.all(demo.map(d => Student.create(d)));
  console.log('Seeded demo students.');
  process.exit(0);
}

seed();

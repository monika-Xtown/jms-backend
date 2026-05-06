require('dotenv').config();
const app = require('./app');
const sequelize = require('./config/db');

const PORT = process.env.PORT || 5000;

sequelize.authenticate()
  .then(() => {
    console.log('Database connected...');
    sequelize.sync({ alter: true }).then(() => {
      app.listen(PORT, () => {
        console.log(`Server started on port ${PORT}`);
      });
    });
  })
  .catch(err => {
    console.error('Error connecting to database:', err);
  });

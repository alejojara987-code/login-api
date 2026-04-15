const mongoose = require('mongoose');

const URI = 'mongodb+srv://Alejo:Alejo123@mongodbadso.uxu7lyw.mongodb.net/login';

const dbconnect = async () => {
  try {
    await mongoose.connect(URI);
    console.log('✅ Conectado a MongoDB Atlas');
  } catch (error) {
    console.log('❌ Error:', error);
  }
};

module.exports = dbconnect;
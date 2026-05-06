const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const WhatsappChat = sequelize.define('WhatsappChat', {
  from: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  reply: {
    type: DataTypes.TEXT,
    allowNull: true,
  }
}, {
  tableName: "whatsapp_chats",
  timestamps: true,
  createdAt: "created_at",
  updatedAt: false
});

module.exports = WhatsappChat;

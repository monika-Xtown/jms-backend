const jwt = require('jsonwebtoken');
const path = require('path');
const fs = require('fs');

const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_for_certificates';
const TOKEN_EXPIRY = '1m';

// Mapping IDs to actual files in protected-assets
const certificateMap = {
  '1': 'iso-cert.jpg',
  '2': 'license-cert.jpg',
  '3': 'gst-cert.jpg',
  '4': 'udyam-cert.png'
};

const getToken = (req, res) => {
  try {
    const { id } = req.params;
    
    if (!certificateMap[id]) {
      return res.status(404).json({ error: 'Certificate not found' });
    }

    const token = jwt.sign({ id }, JWT_SECRET, { expiresIn: TOKEN_EXPIRY });
    res.json({ token });
  } catch (error) {
    console.error('Error generating token:', error);
    res.status(500).json({ error: 'Failed to generate token' });
  }
};

const getImage = (req, res) => {
  try {
    const { id } = req.params;
    const { token } = req.query;

    if (!token) {
      return res.status(403).json({ error: 'Access denied. No token provided.' });
    }

    // Verify token
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      if (decoded.id !== id) {
        return res.status(403).json({ error: 'Invalid token for this resource.' });
      }
    } catch (err) {
      return res.status(403).json({ error: 'Token expired or invalid.' });
    }

    if (!certificateMap[id]) {
      return res.status(404).json({ error: 'Certificate not found' });
    }

    const filename = certificateMap[id];
    const filePath = path.join(__dirname, '../../../protected-assets', filename);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found on server' });
    }

    res.sendFile(filePath);
  } catch (error) {
    console.error('Error serving image:', error);
    res.status(500).json({ error: 'Failed to serve image' });
  }
};

module.exports = {
  getToken,
  getImage
};

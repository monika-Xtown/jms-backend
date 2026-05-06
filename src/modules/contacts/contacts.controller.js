const Contact = require('../../models/contact.model');
const { sendLeadNotification } = require('../../services/email.service');

// Create a new contact submission
exports.createContact = async (req, res) => {
  try {
    const contact = await Contact.create(req.body);
    
    // ✅ CALL EMAIL HERE (before return)
    try {
      await sendLeadNotification(contact);
    } catch (emailError) {
      console.error("❌ Email failed:", emailError.message);
    }

    return res.status(201).json({
      success: true,
      data: contact
    });

  } catch (error) {
    console.error("❌ API error:", error.message);
    return res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// Get all contact submissions
exports.getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.findAll();
    res.status(200).json({ success: true, data: contacts });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get a single contact submission
exports.getContactById = async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    res.status(200).json({ success: true, data: contact });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete a contact submission
exports.deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByPk(req.params.id);
    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }
    await contact.destroy();
    res.status(200).json({ success: true, message: 'Contact deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

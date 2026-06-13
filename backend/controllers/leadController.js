const Lead = require('../models/Lead');

// Get all leads
exports.getAllLeads = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;

    let query = {};

    // Filter by status
    if (status) {
      query.status = status;
    }

    // Search by name, email, or source
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { source: { $regex: search, $options: 'i' } },
      ];
    }

    const skip = (page - 1) * limit;
    const leads = await Lead.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Lead.countDocuments(query);

    res.status(200).json({
      success: true,
      leads,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get single lead
exports.getLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    res.status(200).json({ success: true, lead });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Create lead
exports.createLead = async (req, res) => {
  try {
    const { name, email, phone, source } = req.body;

    if (!name || !email || !phone || !source) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const lead = await Lead.create({
      name,
      email,
      phone,
      source,
    });

    res.status(201).json({ success: true, message: 'Lead created successfully', lead });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: 'Email already exists' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update lead
exports.updateLead = async (req, res) => {
  try {
    const { status, followUpDate } = req.body;

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { status, followUpDate },
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    res.status(200).json({ success: true, message: 'Lead updated successfully', lead });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete lead
exports.deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    res.status(200).json({ success: true, message: 'Lead deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add note to lead
exports.addNote = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ success: false, message: 'Please provide note text' });
    }

    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    lead.notes.push({ text });
    await lead.save();

    res.status(201).json({ success: true, message: 'Note added successfully', lead });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete note from lead
exports.deleteNote = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    lead.notes = lead.notes.filter((note) => note._id.toString() !== req.params.noteId);
    await lead.save();

    res.status(200).json({ success: true, message: 'Note deleted successfully', lead });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get dashboard statistics
exports.getDashboardStats = async (req, res) => {
  try {
    const total = await Lead.countDocuments();
    const newLeads = await Lead.countDocuments({ status: 'New' });
    const contacted = await Lead.countDocuments({ status: 'Contacted' });
    const converted = await Lead.countDocuments({ status: 'Converted' });

    // Get upcoming follow-ups
    const upcomingFollowUps = await Lead.find({
      followUpDate: { $gte: new Date() },
    }).sort({ followUpDate: 1 });

    res.status(200).json({
      success: true,
      stats: {
        total,
        newLeads,
        contacted,
        converted,
      },
      upcomingFollowUps,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

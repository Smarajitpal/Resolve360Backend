const Ticket = require("../models/ticket.model");
const User = require("../models/user.model");

exports.createTicket = async (req, res) => {
  try {
    const ticket = await Ticket.create(req.body);
    res.status(201).json(ticket);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getTickets = async (req, res) => {
  try {
    const filters = req.query;
    const tickets = await Ticket.find(filters).populate("assigneeId teamId");
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id).populate(
      "assigneeId teamId"
    );
    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found" });
    }
    res.json(ticket);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
exports.updateTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(ticket);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.addReply = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    ticket.messages.push({
      from: req.body.from,
      text: req.body.text,
      attachments: req.body.attachments || [],
    });
    await ticket.save();
    res.json(ticket);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.escalateTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id);
    ticket.escalated = true;
    ticket.escalatedAt = new Date();
    await ticket.save();
    res.json({ message: "Ticket escalated", ticket });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

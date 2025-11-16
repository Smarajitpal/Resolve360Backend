const express = require("express");
const router = express.Router();
const ticketController = require("../controllers/ticket.controller");

// Create new ticket (incoming query)
router.post("/", ticketController.createTicket);

// Get all tickets (with filters)
router.get("/", ticketController.getTickets);

// Get single ticket by ID
router.get("/:id", ticketController.getTicketById);

// Update ticket (status, priority, assignee)
router.patch("/:id", ticketController.updateTicket);

// Add reply/message to ticket
router.post("/:id/reply", ticketController.addReply);

// Escalate ticket
router.post("/:id/escalate", ticketController.escalateTicket);

module.exports = router;

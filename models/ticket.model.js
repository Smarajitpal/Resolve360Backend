const mongoose = require("mongoose");

const TicketSchema = new mongoose.Schema(
  {
    channel: {
      type: String,
      enum: ["email", "twitter", "chat", "community"],
      required: true,
    },
    externalId: String, // ID from source platform (e.g., tweet ID, email ID)

    customer: {
      name: String,
      email: String,
      handle: String, // social handle if applicable
    },

    subject: String,

    messages: [
      {
        from: { type: String, enum: ["customer", "agent", "system"] },
        text: String,
        attachments: [String],
        createdAt: { type: Date, default: Date.now },
      },
    ],

    tags: [String], // e.g. ["complaint", "billing", "feature-request"]

    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "low",
    },

    status: {
      type: String,
      enum: ["open", "in_progress", "waiting", "resolved"],
      default: "open",
    },

    teamId: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },

    escalated: { type: Boolean, default: false },
    escalatedAt: Date,

    createdAt: { type: Date, default: Date.now },
    updatedAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ticket", TicketSchema);

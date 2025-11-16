const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: {
      type: String,
      enum: ["agent", "manager", "admin"],
      default: "agent",
    },
    team: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

// Compare password method
UserSchema.methods.comparePassword = function (password) {
  return bcrypt.compare(password, this.passwordHash);
};

module.exports = mongoose.model("User", UserSchema);

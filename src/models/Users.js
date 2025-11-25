const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    contact_email: { type: String, required: true },
    user: { type: String, required: true },
    pwd: { type: String, required: true },
    level: {
      type: String,
      enum: ["admin", "user", "manager"],
      required: true
    },
    status: {
      type: String,
      enum: ["on", "off"],
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);

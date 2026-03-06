const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      unique: true,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

// Middleware: Tự động lọc bỏ document đã xoá mềm khi dùng find
roleSchema.pre(/^find/, async function () {
  this.where({ isDeleted: { $ne: true } });
});

module.exports = mongoose.model("Role", roleSchema);

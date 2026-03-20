const mongoose = require("mongoose");
const Inventory = require("./Inventory");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
  },
  { timestamps: true }
);

// Sau khi tạo Product thì tạo 1 Inventory tương ứng
productSchema.post("save", async function (doc, next) {
  try {
    await Inventory.create({
      product: doc._id,
      stock: 0,
      reserved: 0,
      soldCount: 0,
    });
    console.log(`Created inventory for product: ${doc.name}`);
    next();
  } catch (error) {
    console.error("Error creating inventory:", error);
    next(error);
  }
});

module.exports = mongoose.model("Product", productSchema);

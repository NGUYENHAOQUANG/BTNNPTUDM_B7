const Inventory = require("../models/Inventory");

// 1. Get All Inventory (populate with product)
exports.getAllInventory = async (req, res) => {
  try {
    const list = await Inventory.find().populate("product");
    res.json(list);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Get Inventory by ID (populate with product)
exports.getInventoryById = async (req, res) => {
  try {
    const inventory = await Inventory.findById(req.params.id).populate("product");
    if (!inventory) return res.status(404).json({ message: "Không tìm thấy kho!" });
    res.json(inventory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3. Add_stock - POST ({product, quantity})
exports.addStock = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    const inventory = await Inventory.findOneAndUpdate(
      { product },
      { $inc: { stock: quantity } },
      { new: true, upsert: true }
    ).populate("product");
    res.json(inventory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 4. Remove_stock - POST ({product, quantity})
exports.removeStock = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    // Tìm kiểm xem có đủ stock không
    const inv = await Inventory.findOne({ product });
    if (!inv || inv.stock < quantity) {
      return res.status(400).json({ message: "Kho không đủ số lượng!" });
    }

    const inventory = await Inventory.findOneAndUpdate(
      { product },
      { $inc: { stock: -quantity } },
      { new: true }
    ).populate("product");
    res.json(inventory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 5. Reservation - POST ({product, quantity})
// Giảm stock, tăng reserved
exports.reservation = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    const inv = await Inventory.findOne({ product });
    if (!inv || inv.stock < quantity) {
      return res.status(400).json({ message: "Kho không đủ số lượng để giữ hàng!" });
    }

    const inventory = await Inventory.findOneAndUpdate(
      { product },
      { $inc: { stock: -quantity, reserved: quantity } },
      { new: true }
    ).populate("product");
    res.json(inventory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 6. Sold - POST ({product, quantity})
// Giảm reserved, tăng soldCount
exports.sold = async (req, res) => {
  try {
    const { product, quantity } = req.body;
    const inv = await Inventory.findOne({ product });
    if (!inv || inv.reserved < quantity) {
      return res.status(400).json({ message: "Số lượng giữ hàng không đủ!" });
    }

    const inventory = await Inventory.findOneAndUpdate(
      { product },
      { $inc: { reserved: -quantity, soldCount: quantity } },
      { new: true }
    ).populate("product");
    res.json(inventory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const Role = require("../models/Role");

// CREATE - Tạo mới Role
exports.createRole = async (req, res) => {
  try {
    const newRole = new Role(req.body);
    const result = await newRole.save();
    res.status(201).json(result);
  } catch (err) {
    if (err.code === 11000) {
      return res
        .status(400)
        .json({
          error: `Tên Role '${req.body.name}' đã tồn tại. Vui lòng chọn tên khác!`,
        });
    }
    res.status(400).json({ error: err.message });
  }
};

// READ ALL - Lấy tất cả Roles (không bao gồm role đã xoá mềm)
exports.getRoles = async (req, res) => {
  try {
    const roles = await Role.find();
    res.status(200).json(roles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ BY ID - Lấy Role theo ID
exports.getRoleById = async (req, res) => {
  try {
    const role = await Role.findById(req.params.id);
    if (!role) return res.status(404).json({ message: "Role not found" });
    res.status(200).json(role);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE - Cập nhật Role theo ID
exports.updateRole = async (req, res) => {
  try {
    const role = await Role.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!role) return res.status(404).json({ message: "Role not found" });
    res.status(200).json(role);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE (Soft Delete) - Xoá mềm Role (chỉ đặt isDeleted = true, không xoá thật)
exports.deleteRole = async (req, res) => {
  try {
    const role = await Role.findOneAndUpdate(
      { _id: req.params.id, isDeleted: { $ne: true } },
      { isDeleted: true },
      { new: true },
    );
    if (!role)
      return res
        .status(404)
        .json({ message: "Role not found or already deleted" });
    res.status(200).json({ message: "Role soft deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

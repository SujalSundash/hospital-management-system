const User = require("../models/userModel")
const bcrypt = require('bcryptjs')

//Get all users
const getAllUsers = async (req, res) => {

    try {
        const users = await User.find().select("-password");
        res.status(200).json({ sucess: true, data: users })

    } catch (error) {
        res.status(500).json({ sucess: false, message: error.message })
    }
}

//Get user details by Id
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password")
        if (!user) return res.status(404).json({ sucess: false, message: "User not found" })
        res.status(200).json({ success: true, data: user })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });

    }
}

//Delete user by Id
const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id)
        if (!user) return res.status(404).json({ success: false, message: "User not found" })
        res.status(500).json({ success: true, message: "User deleted Successfully" })
    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}


// UPDATE user role
const updateUserRole = async (req, res) => {
    try {
        const { role } = req.body;
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { role },
            { new: true }
        ).select("-password");
        if (!user) return res.status(404).json({ success: false, message: "User not found" });
        res.status(200).json({ success: true, data: user });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// CHANGE admin password
const changeAdminPassword = async (req, res) => {
    try {
        const { oldPassword, newPassword } = req.body;
        const admin = await User.findById(req.user.id); // assuming admin is authenticated
        const isMatch = await bcrypt.compare(oldPassword, admin.password);
        if (!isMatch) return res.status(400).json({ success: false, message: "Old password is incorrect" });

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        admin.password = hashedPassword;
        await admin.save();

        res.status(200).json({ success: true, message: "Password updated successfully" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}; module.exports = { getAllUsers, getUserById, deleteUser, updateUserRole, changeAdminPassword }
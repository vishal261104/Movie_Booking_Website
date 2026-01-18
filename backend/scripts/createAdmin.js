// scripts/createAdmin.js
// Run this with: node scripts/createAdmin.js

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/userModel.js";
import dotenv from "dotenv";

dotenv.config();

async function createAdminUser() {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✓ Connected to database");

    // Admin details - CHANGE THESE!
    const adminData = {
      fullName: "Admin User",
      username: "admin",
      email: "admin@moviebooking.com",
      phone: "1234567890",
      birthDate: new Date("1990-01-01"),
      password: "Admin@123",
      isAdmin: true
    };

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminData.email });
    if (existingAdmin) {
      console.log("❌ Admin user already exists with email:", adminData.email);
      
      // Update existing user to be admin
      existingAdmin.isAdmin = true;
      await existingAdmin.save();
      console.log("✓ Updated existing user to admin");
      
      process.exit(0);
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminData.password, salt);

    // Create admin user
    const admin = await User.create({
      ...adminData,
      password: hashedPassword
    });

    console.log("\n✓ Admin user created successfully!");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("Email:", adminData.email);
    console.log("Password:", adminData.password);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("\n⚠️  IMPORTANT: Change the password after first login!");
    console.log("Navigate to http://localhost:5174/login to access admin panel\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error creating admin:", error.message);
    process.exit(1);
  }
}

createAdminUser();

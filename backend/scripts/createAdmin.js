/**
 * Script to create an admin user
 * Usage: node backend/scripts/createAdmin.js <email> <password> <name>
 *
 * Example: node backend/scripts/createAdmin.js admin@example.com admin123 "Admin User"
 */

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

// Load environment variables
dotenv.config({ path: path.join(__dirname, "../.env") });

const User = require("../models/User.model");

async function createAdmin() {
  try {
    // Get arguments from command line
    const [, , email, password, name] = process.argv;

    if (!email || !password || !name) {
      console.error("❌ Error: Missing required arguments");
      console.log(
        "\nUsage: node backend/scripts/createAdmin.js <email> <password> <name>"
      );
      console.log(
        'Example: node backend/scripts/createAdmin.js admin@example.com admin123 "Admin User"'
      );
      process.exit(1);
    }

    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Connected to MongoDB");

    // Check if admin already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      if (existingUser.role === "admin") {
        console.log(`⚠️  Admin user with email ${email} already exists`);
        process.exit(0);
      } else {
        // Update existing user to admin
        existingUser.role = "admin";
        existingUser.password = password; // Will be hashed by pre-save hook
        await existingUser.save();
        console.log(`✅ Updated existing user to admin: ${email}`);
        process.exit(0);
      }
    }

    // Create new admin user
    const admin = await User.create({
      name,
      email,
      password,
      role: "admin",
    });

    console.log("✅ Admin user created successfully!");
    console.log(`   Email: ${admin.email}`);
    console.log(`   Name: ${admin.name}`);
    console.log(`   Role: ${admin.role}`);
    console.log(`   ID: ${admin._id}`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error creating admin:", error.message);
    process.exit(1);
  }
}

createAdmin();

const mongoose = require("mongoose")
require("dotenv").config()

const { Categories } = require("../models/categories.schema")

const mockCategories = [
    { name: "Electronics", slug: "electronics" },
    { name: "Mobiles", slug: "mobiles" },
    { name: "Clothing", slug: "clothing" },
    { name: "Books", slug: "books" },
    { name: "Furniture", slug: "furniture" }
];


const seedCategories = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected");

        await Categories.deleteMany();

        await Categories.insertMany(mockCategories);

        console.log("✅ Categories seeded successfully");
        process.exit(0);
    } catch (error) {
        console.error("❌ Seeder failed:", error);
        process.exit(1);
    }
};

seedCategories();

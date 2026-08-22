const express = require("express");
const cors = require("cors");

const app = express();

// ================================
// MIDDLEWARE
// ================================
app.use(cors());
app.use(express.json());

// ================================
// TEMPORARY DATA STORAGE
// ================================
const users = [];
const blogs = [];

// ================================
// HOME ROUTE
// ================================
app.get("/", (req, res) => {
    res.send("Backend server is running successfully!");
});

// ================================
// USER REGISTRATION API
// ================================
app.post("/register", (req, res) => {
    const { name, email, password } = req.body;

    // Check required fields
    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Please provide name, email and password"
        });
    }

    // Check if user already exists
    const existingUser = users.find(
        (user) => user.email === email
    );

    if (existingUser) {
        return res.status(400).json({
            message: "User already exists"
        });
    }

    // Create new user
    const newUser = {
        id: users.length + 1,
        name,
        email,
        password
    };

    // Save user
    users.push(newUser);

    res.status(201).json({
        message: "User registered successfully!",
        user: newUser
    });
});

// ================================
// USER LOGIN API
// ================================
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    // Check required fields
    if (!email || !password) {
        return res.status(400).json({
            message: "Please provide email and password"
        });
    }

    // Find matching user
    const user = users.find(
        (user) =>
            user.email === email &&
            user.password === password
    );

    // User not found
    if (!user) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    // Login successful
    res.status(200).json({
        message: "Login successful!",
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    });
});

// ================================
// CREATE BLOG API
// ================================
app.post("/blogs", (req, res) => {
    const { title, content, author } = req.body;

    // Check required fields
    if (!title || !content || !author) {
        return res.status(400).json({
            message: "Please provide title, content and author"
        });
    }

    // Create new blog
    const newBlog = {
        id: blogs.length + 1,
        title,
        content,
        author
    };

    // Save blog
    blogs.push(newBlog);

    res.status(201).json({
        message: "Blog created successfully!",
        blog: newBlog
    });
});

// ================================
// START SERVER
// ================================
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
const API_URL = "http://localhost:5000";

// ================================
// USER REGISTRATION
// ================================
async function registerUser() {
    const name = document.getElementById("registerName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    const message = document.getElementById("registerMessage");

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        message.textContent = data.message;

    } catch (error) {
        message.textContent = "Error connecting to server!";
    }
}


// ================================
// USER LOGIN
// ================================
async function loginUser() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const message = document.getElementById("loginMessage");

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        message.textContent = data.message;

    } catch (error) {
        message.textContent = "Error connecting to server!";
    }
}


// ================================
// CREATE BLOG
// ================================
async function createBlog() {
    const title = document.getElementById("blogTitle").value;
    const content = document.getElementById("blogContent").value;
    const author = document.getElementById("blogAuthor").value;

    const message = document.getElementById("blogMessage");

    try {
        const response = await fetch(`${API_URL}/blogs`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                content,
                author
            })
        });

        const data = await response.json();

        message.textContent = data.message;

    } catch (error) {
        message.textContent = "Error connecting to server!";
    }
}
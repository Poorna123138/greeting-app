const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

let storedName = "";

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Welcome</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body { background: #1a1a2e; display: flex; justify-content: center; align-items: center; min-height: 100vh; font-family: Arial, sans-serif; }
                .card { background: #16213e; border-radius: 20px; padding: 60px 40px; width: 420px; text-align: center; }
                h1 { color: #7b6ff0; font-size: 2.5rem; margin-bottom: 15px; }
                p { color: #a0aec0; margin-bottom: 30px; }
                input { width: 100%; padding: 16px 20px; border-radius: 30px; border: none; background: #0f3460; color: white; font-size: 1rem; margin-bottom: 20px; outline: none; }
                input::placeholder { color: #718096; }
                button { width: 100%; padding: 18px; border-radius: 30px; border: none; background: #5a52d5; color: white; font-size: 1.1rem; font-weight: bold; cursor: pointer; }
                button:hover { background: #6b63e0; }
            </style>
        </head>
        <body>
            <div class="card">
                <h1>Welcome</h1>
                <p>Please enter your name to receive a greeting.</p>
                <form method="POST" action="/submit">
                    <input type="text" name="username" placeholder="Enter your name" required>
                    <button type="submit">Get Greeting</button>
                </form>
            </div>
        </body>
        </html>
    `);
});

// POST route - takes in name, stores it, redirects
app.post('/submit', (req, res) => {
    storedName = req.body.username;   // Store name in variable
    res.redirect('/greet');           // Redirect to GET route
});

// GET route - displays the stored name
app.get('/greet', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head><title>Greeting</title></head>
        <body>
            <h1>Hello, ${storedName}!</h1>
            <a href="/">Go Back</a>
        </body>
        </html>
    `);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
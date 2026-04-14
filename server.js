
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static folder
const staticPath = path.join(__dirname, "src");

// Demo users
const USERS = [
  { username: "admin", password: "admin123" },
  { username: "user", password: "user123" }
];

// Root -> login
app.get("/", (req, res) => {
  res.redirect("/login");
});

// LOGIN PAGE
app.get("/login", (req, res) => {
  const showError = req.query.error === "1";

  res.send(`
    <h2>Login Page</h2>

    <form method="POST" action="/login">
      <label>Username</label><br/>
      <input name="username" /><br/><br/>

      <label>Password</label><br/>
      <input name="password" type="password" /><br/><br/>

      <button type="submit">Login</button>
    </form>

    ${showError ? "<p style='color:red'>Invalid credentials</p>" : ""}

    <hr/>
    <p><b>Suggested login usernames and passwords:</b></p>
    <ul>
      <li>admin / admin123</li>
      <li>user / user123</li>
    </ul>
  `);
});

// LOGIN SUBMIT
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const validUser = USERS.find(
    u => u.username === username && u.password === password
  );

  if (!validUser) {
    return res.redirect("/login?error=1");
  }

  res.redirect("/dashboard");
});

// DASHBOARD
app.get("/dashboard", (req, res) => {
  res.send(`
    <h2>Dashboard</h2>
    <p>Login successful ✅</p>

    <p>
      <a href="/FeedBackForm.html">Go to Feedback Form</a>
    </p>

    <p>
      <a href="/login">Logout</a>
    </p>
  `);
});

// STATIC FILES LAST
app.use(express.static(staticPath));

// START SERVER
app.listen(PORT, () => {
  console.log("✅ Server running at http://localhost:" + PORT);
});

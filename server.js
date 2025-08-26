const express = require("express");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json()); // in case you send JSON
app.use(express.static(path.join(__dirname, "public"))); // serve index.html

// Route for handling form submission
app.post("/submit-form", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).send("All fields are required.");
    }

    // Configure mail transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true, // true for 465, false for 587
      auth: {
        user: process.env.GMAIL_USER || "shivayaraganaboina@gmail.com",
        pass: process.env.GMAIL_PASS || "pxijdoaiqypunwvy",
      },
    });

    // Mail options
    const mailOptions = {
      from: `"${name}" <${email}>`,
      to: "shivayaraganaboina@gmail.com", // destination email
      subject: `New Contact Form Submission from ${name}`,
      text: `You got a new message!\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}`,
    };

    // Send mail
    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent:", info.response);

    res.send("Thank you for contacting us. We’ll get back to you soon!");
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).send("Error sending message. Check server logs.");
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

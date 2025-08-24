// email-sender.js
const nodemailer = require("nodemailer");

// Create transporter (configure with your email service)
const transporter = nodemailer.createTransporter({
  service: "gmail", // or your email service
  auth: {
    user: "your-email@gmail.com", // replace with your email
    pass: "your-app-password", // replace with your app password (not regular password)
  },
});

// Email options
const mailOptions = {
  from: "your-email@gmail.com",
  to: "recipient-email@example.com",
  subject: "Test Email from Node.js",
  text: "This is a test email sent from Node.js using Nodemailer!",
};

// Send email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log("Error sending email:", error);
  } else {
    console.log("Email sent successfully:", info.response);
  }
});

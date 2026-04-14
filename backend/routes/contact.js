import express from "express";
import ContactMessage from "../models/ContactMessage.js";
import nodemailer from "nodemailer";
import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

const getTransporter = () => 
    nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
    }
});

// POST message
router.post("/", async (req, res) => {
  try {

    const transporter = getTransporter();

    const { name, email, phone, message } = req.body;

    const newMessage = new ContactMessage({
      name,
      email,
      phone,
      message
    });

    // ✅ save to DB
    await newMessage.save();

    // ✅ send email
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "New Concierge Inquiry - ChronoLux",
      html: `
        <h2>New Support Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong> ${message}</p>
      `
    });

    // ✅ ONLY ONE RESPONSE (always last)
    return res.json({
      success: true,
      msg: "Message sent successfully"
    });

  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      msg: "Failed to save message"
    });
  }
});

// GET all messages
router.get("/", adminAuth, async(req, res) => {
    try{
        const messages = await ContactMessage.find().sort({
            createdAt:-1
        });

        res.json(messages);
    } catch (err) {
        res.status(500).json({
            msg:"Failed to fetch messages"
        });
    }
});

// delete msg from admin
router.delete("/:id", adminAuth, async(req, res) => {
    try{
        await ContactMessage.findByIdAndDelete(req.params.id);

        res.json({msg:"Deleted successfully"});
    } catch (err) {
        res.status(500).json({msg:"Delete failed"})
    }
});

// patch route
router.patch("/:id", adminAuth, async(req, res) => {
    try{
        const updated = await ContactMessage.findByIdAndUpdate(
            req.params.id,
            {status:"Resolved"},
            {new:true}
        );

        res.json(updated);
    } catch (err) {
        res.status(500).json({msg:"Update failed"})
    }
});

// console.log("EMAIL:", process.env.EMAIL_USER);
// console.log("PASS:", process.env.EMAIL_PASS);

export default router;
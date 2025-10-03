import nodemailer from 'nodemailer';
import 'dotenv/config';
import ContactInfo from '../models/contactInfo.js';


// Nodemailer transporter setup
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendContactForm = async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: 'Please fill all fields' });
  }

  try {
    const mailOptions = {
      from: `"${name}" <${email}>`,
      to: process.env.CONTACT_FORM_RECIPIENT,
      subject: `New Contact Form Submission: ${subject}`,
      text: `You have a new submission from:\nName: ${name}\nEmail: ${email}\nMessage: ${message}`,
      html: `<p>You have a new submission from:</p>
             <ul>
               <li><strong>Name:</strong> ${name}</li>
               <li><strong>Email:</strong> ${email}</li>
             </ul>
             <p><strong>Message:</strong></p>
             <p>${message}</p>`,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: 'Thank you! Your message has been sent.' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Something went wrong. Please try again later.' });
  }
};

export const getContactInfo = async (req, res) => {
  try {
    // Fetch contact info from MongoDB using Mongoose
    const contactInfo = await ContactInfo.findOne({ branch: 'mainBranch' });
    if (!contactInfo) {
      return res.status(404).json({ message: 'Contact information not found.' });
    }
    res.status(200).json(contactInfo);
  } catch (error) {
    console.error('Error fetching contact info:', error);
    res.status(500).json({ message: 'Failed to fetch contact information.' });
  }
};
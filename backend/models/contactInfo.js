import mongoose from 'mongoose';

const contactInfoSchema = new mongoose.Schema({
  branch: {
    type: String,
    required: true,
    unique: true,
  },
  address: String,
  email: String,
  phone: String,
  location: {
    lat: Number,
    lng: Number,
  },
});

const ContactInfo = mongoose.model('ContactInfo', contactInfoSchema);

export default ContactInfo;

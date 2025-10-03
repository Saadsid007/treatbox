'use client';

import { useState } from 'react';
import { FaUser, FaEnvelope, FaPenNib, FaMapMarkerAlt, FaPhoneAlt, FaInstagram, FaFacebook } from 'react-icons/fa';
import axios from 'axios';

export default function ContactClient({ contactInfo }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ message: '', type: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ message: 'Sending...', type: 'info' });
    try {
      const res = await axios.post(process.env.NEXT_PUBLIC_API_URL + '/api/contact', formData);
      setStatus({ message: res.data.message, type: 'success' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus({
        message: error.response?.data?.message || 'Failed to send message.',
        type: 'error',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const statusClasses = {
    success: 'bg-green-100 text-green-800',
    error: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl max-w-5xl w-full grid lg:grid-cols-2 overflow-hidden">
      {/* Form Section */}
      <div className="p-6 sm:p-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Get in Touch</h1>
        <p className="text-gray-500 mb-8">Have a question or feedback? Drop us a line!</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Inputs */}
          <div className="relative">
            <FaUser className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400" />
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Your Name" required className="w-full p-3 pl-12 border border-gray-300 rounded-lg text-base transition-colors focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500" />
          </div>
          <div className="relative">
            <FaEnvelope className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400" />
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your Email" required className="w-full p-3 pl-12 border border-gray-300 rounded-lg text-base transition-colors focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500" />
          </div>
          <div className="relative">
            <FaPenNib className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400" />
            <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} placeholder="Subject" required className="w-full p-3 pl-12 border border-gray-300 rounded-lg text-base transition-colors focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500" />
          </div>
          <div>
            <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} placeholder="Your Message..." required className="w-full p-3 border border-gray-300 rounded-lg text-base transition-colors focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500"></textarea>
          </div>
          <button type="submit" disabled={submitting} className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold text-base cursor-pointer transition-all duration-300 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transform hover:scale-105">
            {submitting ? 'Sending...' : 'Send Message'}
          </button>
          {status.message && <p className={`mt-4 p-3 rounded-lg text-center ${statusClasses[status.type] || ''}`}>{status.message}</p>}
        </form>
      </div>

      {/* Contact Info Section */}
      <div className="bg-green-600 text-white p-6 sm:p-10 flex flex-col justify-center">
        <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
        <p className="mb-8 text-green-100">Find us at our office or drop us an email. We&#39;re always here to help.</p>
        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <FaMapMarkerAlt className="text-2xl mt-1 text-green-200" />
            <div>
              <h3 className="font-semibold text-lg">Our Office</h3>
              <p className="text-green-100">{contactInfo?.address || 'Loading...'}</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <FaEnvelope className="text-2xl mt-1 text-green-200" />
            <div>
              <h3 className="font-semibold text-lg">Email Us</h3>
              <a href={`mailto:${contactInfo?.email}`} className="text-green-100 hover:text-white hover:underline">{contactInfo?.email || 'Loading...'}</a>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <FaPhoneAlt className="text-2xl mt-1 text-green-200" />
            <div>
              <h3 className="font-semibold text-lg">Call Us</h3>
              <a href={`tel:${contactInfo?.phone}`} className="text-green-100 hover:text-white hover:underline">{contactInfo?.phone || 'Loading...'}</a>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-green-500/50">
          <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="https://instagram.com/treatbox.noida" target="_blank" rel="noopener noreferrer" className="text-green-200 hover:text-white transition-transform transform hover:scale-110"><FaInstagram size={28} /></a>
            <a href="https://facebook.com/treatbox.noida" target="_blank" rel="noopener noreferrer" className="text-green-200 hover:text-white transition-transform transform hover:scale-110"><FaFacebook size={28} /></a>
          </div>
        </div>
      </div>
    </div>
  );
}
import axios from 'axios';
import ContactClient from '@/components/ContactClient';

export const metadata = {
  title: 'Contact',
  description: 'Get in touch with TreatBox. We are here to answer your questions, take your feedback, or help with your orders. Contact us via form, email, or phone.',
  alternates: {
    canonical: '/contact',
  },
  keywords: ['contact TreatBox', 'TreatBox address', 'TreatBox phone', 'customer support', 'food delivery contact'],
};

async function getContactInfo() {
  try {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/contact/info`);
    return res.data;
  } catch (error) {
    console.error('Failed to fetch contact info', error);
    return null;
  }
}

const ContactPage = async () => {
  const contactInfo = await getContactInfo();

  return (
    <div className="bg-gradient-to-br from-green-50 via-stone-50 to-amber-50 min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 pt-20 mt-8">
      <ContactClient contactInfo={contactInfo} />
    </div>
  );
};
export default ContactPage;
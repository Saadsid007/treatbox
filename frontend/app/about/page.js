
import axios from 'axios';
import Image from 'next/image';
import ExpandableText from '@/components/ExpandableText';

export const metadata = {
  title: 'About',
  description: 'Learn about the passionate team behind TreatBox. We are dedicated to bringing you the most delicious and heartwarming treats, made with love and the finest ingredients.',
  alternates: {
    canonical: '/about',
  },
  keywords: ['TreatBox team', 'about TreatBox', 'our story', 'food lovers', 'chefs'],
};

async function getTeam() {
  try {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/about/team`);
    return res.data;
  } catch (err) {
    console.error('Failed to fetch team information:', err.message);
    return [];
  }
}
const AboutPage = async () => {
  const team = await getTeam();

  return (
    <div className="bg-gradient-to-br from-green-50 via-stone-50 to-amber-50 pt-20 min-h-screen">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:py-24 lg:px-8">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 tracking-tight">
            Meet the <span className="text-green-600">Heart</span> of TreatBox
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            We are a team of passionate food lovers dedicated to bringing you the most delicious and heartwarming treats, made with love and the finest ingredients.
          </p>
        </div>

        {/* Team Members Section */}
        <div className="mt-20 flex justify-center">
          {team && team.length > 0 ? (
            team.map((member) => (
            <div key={member._id} className="flex flex-col md:flex-row items-center bg-white rounded-2xl shadow-lg overflow-hidden max-w-4xl w-full p-8 gap-8 md:gap-12 transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <div className="relative w-48 h-48 md:w-64 md:h-64 flex-shrink-0">
                <Image
                priority
                  src={member.imageUrl || 'https://via.placeholder.com/300'}
                  alt={`Photo of ${member.name}`}
                  width={300}
                  height={300}
                  className="rounded-full ring-4 ring-offset-4 ring-green-500/30"
                />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-3xl font-bold text-gray-900">{member.name}</h3>
                <p className="mt-1 text-lg font-medium text-green-600">{member.title}</p>
                <ExpandableText text={member.description} maxLength={200} />
              </div>
            </div>
          ))
          ) : (
            <div className="text-center text-gray-600">
              <p>Our team is currently camera-shy! Information will be up soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
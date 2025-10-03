'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';

export default function TeamSection() {
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await axios.get(process.env.NEXT_PUBLIC_API_URL + '/api/about/team');
        if (res.data && res.data.length > 0) {
          setMember(res.data[0]); // Displaying only the first team member
        }
      } catch (err) {
        setError('Failed to load team information.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeam();
  }, []);

  if (loading) {
    return (
      <section className="py-12 md:py-20">
        <div className="container mx-auto text-center">
          <div className="animate-pulse">
            <div className="w-32 h-32 md:w-48 md:h-48 mx-auto bg-gray-300 rounded-full"></div>
            <div className="h-8 bg-gray-300 rounded w-48 mx-auto mt-6"></div>
            <div className="h-6 bg-gray-300 rounded w-32 mx-auto mt-2"></div>
            <div className="h-4 bg-gray-300 rounded w-full max-w-lg mx-auto mt-4"></div>
            <div className="h-4 bg-gray-300 rounded w-full max-w-md mx-auto mt-2"></div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !member) {
    // Don't render the section if there's an error or no member
    return null;
  }

  return (
    <section className="">

      <div className="mt-12 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden p-6 sm:p-8 flex flex-col md:flex-row items-center gap-8 animate-fade-in-up transition-shadow duration-300 hover:shadow-xl">
          {/* Image */}
          <div className="relative w-32 h-32 md:w-48 md:h-48 flex-shrink-0">
            <Image
              src={member.imageUrl || 'https://via.placeholder.com/300'}
              alt={`Photo of ${member.name}`}
              width={200}
              height={200}
              className="rounded-full object-cover ring-4 ring-offset-4 ring-green-500/30"
            />
          </div>
          {/* Content */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{member.name}</h3>
            <p className="mt-1 text-lg font-medium text-green-600">{member.title}</p>
            <p className="mt-4 max-w-2xl text-gray-600 leading-relaxed line-clamp-3">
              {member.description}
            </p>
            <div className="mt-8">
              <Link href="/about" className="inline-block bg-green-600 text-white font-semibold py-3 px-8 rounded-full hover:bg-green-700 transition-colors duration-300 transform hover:scale-105">
                  Know More About Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import { FaStore, FaLeaf, FaUtensils } from "react-icons/fa";

export default function VisionSection() {
  const visions = [
    {
      id: 1,
      title: "New Outlets",
      icon: <FaStore size={40} />,
      desc: "Expanding to 5 new cities in the coming year to serve more foodies.",
    },
    {
      id: 2,
      title: "Sustainable Practices",
      icon: <FaLeaf size={40} />,
      desc: "Using eco-friendly packaging and reducing food waste.",
    },
    {
      id: 3,
      title: "Innovative Menu",
      icon: <FaUtensils size={40} />,
      desc: "Introducing fusion dishes blending local and global cuisines.",
    },
  ];

  return (
    <section className="pb-4">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-center text-stone-900 mb-10 md:mb-10 tracking-tight">
          <span className="text-green-600">Our </span>Vision
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {visions.map((vision) => (
            <div
              key={vision.id}
              className="group bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 relative overflow-hidden border-b-4 border-transparent hover:border-green-600"
            >
              {/* Card Content */}
              <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
                <div className="text-green-600 group-hover:scale-110 transition-transform duration-300">
                  {vision.icon}
                </div>
                <h3 className="text-xl font-semibold text-stone-800">{vision.title}</h3>
                <p className="text-stone-600 text-sm">{vision.desc}</p>
              </div>

              {/* Hover Arrow Button */}
              <div className="absolute bottom-[-18px] left-1/2 transform -translate-x-1/2">
                <div className="bg-white shadow-lg border border-stone-200 rounded-full p-3 text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
                  →
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

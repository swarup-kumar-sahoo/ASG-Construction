'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const steps = [
  {
    title: "Initial Consultation and Feasibility Study",
    description: "We start by understanding your needs, budget, and timeline. We also conduct a feasibility study to assess the viability of the project."
  },
  {
    title: "Design and Planning",
    description: "Our architects and engineers create detailed plans, blueprints, and 3D models. We also obtain all the necessary permits and approvals."
  },
  {
    title: "Site Preparation and Foundation",
    description: "The construction site is cleared, and the foundation is laid. This is a critical step that ensures the stability of the building."
  },
  {
    title: "Framing and Structural Work",
    description: "The skeleton of the building is erected, including the walls, floors, and roof. This is when the building starts to take shape."
  },
  {
    title: "Interior and Exterior Finishes",
    description: "The interior and exterior of the building are finished with materials of your choice. This includes everything from flooring and painting to windows and doors."
  },
  {
    title: "Final Inspection and Handover",
    description: "A final inspection is conducted to ensure that everything is in order. Once you are satisfied, we hand over the keys to your new home."
  }
];

export default function Planning() {
  const [visibleSteps, setVisibleSteps] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisibleSteps(prev => [...prev, entry.target.dataset.index]);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    const targets = document.querySelectorAll('.step');
    targets.forEach(target => observer.observe(target));

    return () => targets.forEach(target => observer.unobserve(target));
  }, []);

  return (
    <main className="min-h-screen text-black bg-gray-50 pt-20">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8">Construction Planning and Execution</h1>
        
        <div className="relative h-96 w-full mb-8">
          <Image
            src="/hero1.jpg"
            alt="Construction Planning"
            layout="fill"
            objectFit="cover"
            className="rounded-lg"
          />
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-4">Our Approach to Residential Construction</h2>
          <p className="text-gray-700 leading-relaxed">
            At our company, we believe that a successful construction project starts with meticulous planning and ends with flawless execution. Our team of experienced architects, engineers, and project managers work closely with our clients to understand their vision and requirements. We use the latest technology and software to create detailed plans and 3D models, which helps in visualizing the final outcome and making any necessary adjustments before the construction begins.
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            We are committed to transparency and communication throughout the construction process. Our clients are kept informed about the progress of their project with regular updates and site visits. We also have a dedicated project manager for each project who is responsible for ensuring that the project is completed on time, within budget, and to the highest quality standards.
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-4">Ongoing Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="border rounded-lg p-4">
              <h3 className="text-xl font-semibold mb-2">Modern Villa in the Suburbs</h3>
              <p className="text-gray-600">A spacious and luxurious villa with a contemporary design, featuring a swimming pool and a large garden. Expected completion: December 2025.</p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="text-xl font-semibold mb-2">Downtown Apartment Complex</h3>
              <p className="text-gray-600">A multi-story apartment building with modern amenities and a stunning view of the city. Expected completion: June 2026.</p>
            </div>
            <div className="border rounded-lg p-4">
              <h3 className="text-xl font-semibold mb-2">Eco-Friendly Family Home</h3>
              <p className="text-gray-600">A sustainable and energy-efficient home built with eco-friendly materials and a focus on green living. Expected completion: March 2026.</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-center mb-12">Step-by-Step Building Process</h2>
          <div className="relative wrap overflow-hidden p-10 h-full">
            <div className="border-2-2 absolute border-opacity-20 border-gray-700 h-full border" style={{left: '50%'}}></div>
            {steps.map((step, index) => (
              <div key={index} data-index={index} className={`step mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? 'flex-row-reverse left-timeline' : 'right-timeline'}`}>
                <div className="order-1 w-5/12"></div>
                <div className={`z-20 flex items-center order-1 bg-gray-800 shadow-xl w-8 h-8 rounded-full transform transition-transform duration-500 ${visibleSteps.includes(String(index)) ? 'scale-110' : 'scale-90'}`}>
                  <h1 className="mx-auto font-semibold text-lg text-white">{index + 1}</h1>
                </div>
                <div className={`order-1 bg-red-400 rounded-lg shadow-xl w-5/12 px-6 py-4 transform transition-transform duration-500 ${visibleSteps.includes(String(index)) ? 'scale-100' : 'scale-0'} ${index % 2 === 0 ? 'translate-x-0' : '-translate-x-0'}`}>
                  <h3 className="font-bold text-white text-xl">{step.title}</h3>
                  <p className="text-sm text-white leading-snug tracking-wide">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}


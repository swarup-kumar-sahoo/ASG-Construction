"use client";
import { useState } from 'react';

const faqs = [
  {
    question: "What types of construction projects do you handle?",
    answer: "We specialize in a wide range of construction projects, including residential, commercial, and industrial buildings. We also have experience with renovations and remodeling projects."
  },
  {
    question: "How long does a typical construction project take?",
    answer: "The duration of a project depends on its scope and complexity. A small residential project might take a few months, while a large commercial building could take over a year. We provide a detailed timeline before starting any project."
  },
  {
    question: "How do you ensure the quality of your work?",
    answer: "We have a rigorous quality control process that includes regular inspections and testing of materials. We also work with a team of experienced and certified professionals to ensure that all our projects meet the highest standards."
  }
];

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center">Frequently Asked Questions</h2>
          <div className="mt-8 space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-t-2 border-gray-200 pt-4">
                <dt>
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="text-left w-full flex justify-between items-start text-gray-400"
                  >
                    <span className="font-medium text-gray-900">{faq.question}</span>
                    <span className="ml-6 h-7 flex items-center">
                      <svg
                        className={`${activeIndex === index ? '-rotate-180' : 'rotate-0'} h-6 w-6 transform`}
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                </dt>
                {activeIndex === index && (
                  <dd className="mt-2 pr-12">
                    <p className="text-base text-gray-500">{faq.answer}</p>
                  </dd>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

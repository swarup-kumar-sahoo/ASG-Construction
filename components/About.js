const About = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              About <a href="/planning"><span className="text-orange-600">ASG Group</span></a> 
            </h2>
            <p className="mt-6 text-lg text-gray-700">
              We are a team of passionate builders and engineers dedicated to 
              shaping skylines and crafting enduring structures. With over 
              <span className="font-semibold text-gray-900"> 20+ years of experience</span>, 
              ASG Group stands for trust, quality, and innovation in construction.
            </p>

            {/* Why Choose Us */}
            <div className="mt-10">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Why Choose Us
              </h3>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
                  <h4 className="text-lg font-semibold text-orange-600">Expert Team</h4>
                  <p className="text-gray-600 text-sm mt-2">
                    Skilled engineers and professionals delivering top-class projects.
                  </p>
                </div>
                <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
                  <h4 className="text-lg font-semibold text-orange-600">On-Time Delivery</h4>
                  <p className="text-gray-600 text-sm mt-2">
                    We value your time with a strong commitment to deadlines.
                  </p>
                </div>
                <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
                  <h4 className="text-lg font-semibold text-orange-600">Quality Materials</h4>
                  <p className="text-gray-600 text-sm mt-2">
                    Using only the best resources to ensure long-lasting structures.
                  </p>
                </div>
                <div className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition">
                  <h4 className="text-lg font-semibold text-orange-600">Client Satisfaction</h4>
                  <p className="text-gray-600 text-sm mt-2">
                    98% of our clients recommend us for future projects.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="/hero3.jpg"
              alt="About ASG Group"
              className="rounded-2xl shadow-lg object-cover w-full h-[500px]"
            />
            <div className="absolute -bottom-6 -left-6 bg-orange-600 text-white px-6 py-4 rounded-xl shadow-lg">
              <p className="text-3xl font-bold">20+</p>
              <p className="text-sm">Years of Excellence</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;

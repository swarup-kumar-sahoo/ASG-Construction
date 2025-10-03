import { Home, Building2, Factory } from "lucide-react";

const Services = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
            Our <span className="text-orange-600">Services</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            At <span className="font-semibold">ASG Group</span>, we deliver a wide range of construction solutions tailored to meet your needs with excellence and innovation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Residential */}
          <div className="group relative bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 duration-500 overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-orange-600 rounded-r-lg transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top"></div>
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-tr from-orange-100 to-orange-200 rounded-full mb-5">
                <Home className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Residential</h3>
              <p className="text-gray-600 text-base">
                From custom homes to modern renovations, we create spaces that reflect your lifestyle and vision.
              </p>
            </div>
          </div>

          {/* Commercial */}
          <div className="group relative bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 duration-500 overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-orange-600 rounded-r-lg transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top"></div>
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-tr from-orange-100 to-orange-200 rounded-full mb-5">
                <Building2 className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Commercial</h3>
              <p className="text-gray-600 text-base">
                Delivering innovative office buildings, retail outlets, and business spaces designed for growth.
              </p>
            </div>
          </div>

          {/* Industrial */}
          <div className="group relative bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 duration-500 overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-orange-600 rounded-r-lg transform scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top"></div>
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-tr from-orange-100 to-orange-200 rounded-full mb-5">
                <Factory className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">Industrial</h3>
              <p className="text-gray-600 text-base">
                Building warehouses, factories, and advanced industrial facilities that stand the test of time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

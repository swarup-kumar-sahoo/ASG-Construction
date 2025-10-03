import { Phone, Mail, MessageCircle, Facebook, Twitter, Linkedin, Instagram, ArrowRight, User, BookText, MessageSquare } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-20 bg-gray-900" id="contact">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Contact Info */}
          <div className="text-left">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Contact <span className="text-orange-500">Us</span>
            </h2>
            <p className="mt-4 text-lg text-gray-300">
              Ready to start your next project? We’re here to help you build 
              with trust, quality, and innovation.
            </p>

            <div className="mt-12 space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-gray-800 p-3 rounded-full">
                  <Phone className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white">Call Us</h4>
                  <p className="mt-1 text-gray-300">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-gray-800 p-3 rounded-full">
                  <Mail className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white">Email Us</h4>
                  <p className="mt-1 text-gray-300">contact@asg-group.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-gray-800 p-3 rounded-full">
                  <MessageCircle className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-white">WhatsApp</h4>
                  <p className="mt-1 text-gray-300">+91 98765 43210</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-6">Send us a message</h3>
            <form action="#" method="POST" className="space-y-5">
              <div className="relative">
                <User className="w-5 h-5 text-gray-400 absolute top-1/2 left-4 -translate-y-1/2" />
                <input type="text" placeholder="Full Name" className="w-full bg-gray-900 border border-gray-700 rounded-lg py-3 pr-4 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>
              <div className="relative">
                <Mail className="w-5 h-5 text-gray-400 absolute top-1/2 left-4 -translate-y-1/2" />
                <input type="email" placeholder="Email Address" className="w-full bg-gray-900 border border-gray-700 rounded-lg py-3 pr-4 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>
              <div className="relative">
                <BookText className="w-5 h-5 text-gray-400 absolute top-1/2 left-4 -translate-y-1/2" />
                <input type="text" placeholder="Subject" className="w-full bg-gray-900 border border-gray-700 rounded-lg py-3 pr-4 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500" />
              </div>
              <div className="relative">
                <MessageSquare className="w-5 h-5 text-gray-400 absolute top-6 left-4" />
                <textarea placeholder="Your Message" rows="4" className="w-full bg-gray-900 border border-gray-700 rounded-lg py-3 pr-4 pl-12 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"></textarea>
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 text-lg font-semibold text-white bg-orange-600 rounded-lg shadow-lg hover:bg-orange-700 transition-transform transform hover:scale-105"
              >
                Send Message <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="container mx-auto px-6 md:px-12 lg:px-20 mt-20 pt-8 border-t border-gray-700 text-center">
        <div className="flex justify-center gap-6 mb-6">
          <a href="#" className="text-gray-400 hover:text-orange-500 transition"><Facebook className="w-6 h-6" /></a>
          <a href="#" className="text-gray-400 hover:text-orange-500 transition"><Twitter className="w-6 h-6" /></a>
          <a href="#" className="text-gray-400 hover:text-orange-500 transition"><Linkedin className="w-6 h-6" /></a>
          <a href="#" className="text-gray-400 hover:text-orange-500 transition"><Instagram className="w-6 h-6" /></a>
        </div>
        <p className="text-gray-500">&copy; {new Date().getFullYear()} ASG Group. All Rights Reserved.</p>
      </div>
    </section>
  );
};

export default Contact;

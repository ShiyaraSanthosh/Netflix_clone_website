import React from 'react';
import logo from '../../public/assets/image/logo.png';
import background from '../../public/assets/image/background.png';

const Header = () => {
  return (
    <div
      className="relative h-[90vh] w-full text-white"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10">
        {/* navigation bar */}
        <div className="px-4 sm:px-8 md:px-30 py-4 md:py-20">
          <div className="flex justify-between items-center">
            <img className="w-24 sm:w-32" src={logo} alt="logo" />

            <div className="flex items-center gap-2 sm:gap-4">
              <select className="bg-transparent border border-gray-400 rounded px-2 py-1 text-white text-sm sm:text-base">
                <option className="text-black">English</option>
                <option className="text-black">Hindi</option>
              </select>
              <button className="px-3 py-2 rounded text-white bg-red-600 hover:bg-red-700 text-sm sm:text-base">
                Sign In
              </button>
            </div>
          </div>
        </div>

        {/* heading + input section */}
        <div className="text-center px-4 sm:px-12 md:px-24 lg:px-60 space-y-4 sm:space-y-6 py-16 md:py-24">
          <h1 className="font-sans text-white text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight">
            Unlimited movies,<br className="hidden sm:block" /> shows, and more
          </h1>

          <h4 className="text-base sm:text-lg md:text-xl font-semibold">
            Starts at ₹149. Cancel at any time.
          </h4>

          <p className="text-sm sm:text-base">
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-0">
            <input
              className="border border-gray-700 rounded px-4 py-3 w-full sm:w-80 text-white bg-black/60 placeholder-gray-300"
              type="email"
              placeholder="Email address"
            />
            <button className="px-6 py-3 rounded text-white bg-red-600 hover:bg-red-700 text-base font-medium">
              Get Started &#x2192;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;

import React from 'react';
import logo from '../../public/assets/image/logo.png';
import background from '../../public/assets/image/background.png';
const Header = () => {
  return (
    <div
      className="relative h-190 w-full text-white"
      style={{
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black opacity-72"></div>

      <div className="relative z-10">
        {/* navigation bar */}
        <div className="px-30 py-20">
          <div className="flex justify-between items-center">
            <img className="w-32" src={logo} alt="logo" />
            <div className="flex items-center gap-4">
              <select className="bg-transparent border border-gray-400 rounded px-2 py-1 text-white">
                <option className="text-black">English</option>
                <option className="text-black">Hindi</option>
              </select>
              <button className="px-3 py-2 rounded text-white bg-red-600 hover:bg-red-700 text-l">
                Sign In
              </button>
            </div>
          </div>
        </div>

        {/* heading and input section */}
        <div className="text-center px-60 space-y-6 py-30">
          <h1 className="font-sans text-white text-6xl font-extrabold">
            Unlimited movies,<br /> shows, and more
          </h1>
          <h4 className="text-xl font-bold">Starts at ₹149. Cancel at any time.</h4>
          <p>Ready to watch? Enter your email to create or restart your membership.</p>
          <div>
            <input
              className="border border-gray-700 rounded px-4 py-4 w-80 mx-2 text-white"
              type="email"
              placeholder="Email address"
            />
            <button className="px-4 py-4 rounded text-white bg-red-600 hover:bg-red-700 text-l">
              Get Started &#x2192;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;

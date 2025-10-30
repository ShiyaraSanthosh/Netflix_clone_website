import React from 'react';

const Footer = () => {
    return (
        <div className="bg-black text-white text-center py-12">
            
            <p className="text-lg mb-6">
                Ready to watch? Enter your email to create or restart your membership.
            </p>

            <div className="flex justify-center items-center mb-10 flex-wrap gap-3">
                <input
                    className="border border-gray-700 rounded px-4 py-3 w-80 text-white bg-transparent"
                    type="email"
                    placeholder="Email address"
                />
                <button className="px-6 py-3 rounded text-white bg-red-600 hover:bg-red-700 text-lg">
                    Get Started &#x2192;
                </button>
            </div>

            <p className="text-gray-400 mb-8">
                Questions? Call <a href="#" className="underline hover:text-red-500">000-800-919-1743</a>
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-gray-400 justify-items-center">
                <a href="#" className="underline hover:text-red-500">FAQ</a>
                <a href="#" className="underline hover:text-red-500">Help Center</a>
                <a href="#" className="underline hover:text-red-500">Terms of Use</a>
                <a href="#" className="underline hover:text-red-500">Privacy</a>
                <a href="#" className="underline hover:text-red-500">Jobs</a>
                <a href="#" className="underline hover:text-red-500">Cookie Preferences</a>
                <a href="#" className="underline hover:text-red-500">Legal Notices</a>
                <a href="#" className="underline hover:text-red-500">Corporate Information</a>
            </div>
        </div>
    );
};

export default Footer;

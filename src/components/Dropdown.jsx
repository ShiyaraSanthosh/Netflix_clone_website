import React, { useState } from 'react';
const faqData = [
    {
        question: "What is Netflix?",
        answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices.You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!"
    },
    {
        question: "How much does Netflix cost?",
        answer:"Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649 a month. No extra costs, no contracts."
    },
    {
        question: "Where can I watch?",
        answer:"Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.You can also download your favourite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere."
    },
    {
        question: "How do I cancel?",
        answer:"Netflix is flexible. There are no pesky contracts and no commitments. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime."

    },
    {
        question: "What can I watch on Netflix?",
        answer: "Netflix has an extensive library of feature films, documentaries, shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want."
    }
]
const Dropdown = () => {
    const [activeToggle, setActiveToggle] = useState(null);
    const Toggle = (index) => {
        setActiveToggle(prev => (prev === index ? null : index));
    }
    return (
        <div className='bg-black text-white px-30 py-8'>
            <h1 className="font-semibold text-3xl mb-8">Frequently Asked Questions
            </h1>
            <div>
                {faqData.map((item,index) => (
                    <div key={index} className="mb-4 border border-gray-700 py-3 px-3 bg-gray-800 border-b-indigo-500 hover:bg-gray-900 ">
                        <button
                            onClick={() => Toggle(index)}
                            className="w-full text-left px-6 py-4 text-2xl font-medium focus:outline-none"
                        >
                            {item.question}
                        </button>
                        {activeToggle === index && (
                            <p className="text-lg text-gray-300 px-6 pb-6 transition-all duration-300 ease-in-out">
                                {item.answer}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Dropdown;

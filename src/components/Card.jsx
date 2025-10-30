import React from "react";
import television from "../../public/assets/image/television.png";
import arrow from "../../public/assets/image/down-arrow.png";
import popper from "../../public/assets/image/poppers.png";
import theater from "../../public/assets/image/theater.png";

const cards = [
  {
    title: "Enjoy on your TV",
    text: "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
    image: television,
  },
  {
    title: "Download your shows to watch offline",
    text: "Save your favourites easily and always have something to watch.",
    image: arrow,
  },
  {
    title: "Watch everywhere",
    text: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
    image: popper,
  },
  {
    title: "Create profiles for kids",
    text: "Send kids on adventures with their favourite characters in a space made just for them.",
    image: theater,
  },
];

const Card = () => {
  return (
    <div className="bg-black text-white px-30 py-12">
      <h1 className="font-semibold text-3xl mb-8">More reasons to join</h1>

     
      <div className="flex gap-9 justify-center px-1">
        {cards.map((item, index) => (
          <div
            key={index}
            className="relative flex flex-col justify-between p-6 w-72 h-80 rounded-2xl "
            style={{
              background: "linear-gradient(to top left, #26073d, #4e0853d3)",
            }}
          >
            <div>
              <h2 className="text-3xl font-bold mb-2">{item.title}</h2>
              <p className="text-sm opacity-90 ">{item.text}</p>
            </div>

            
            <img
              src={item.image}
              alt="icon"
              className="absolute bottom-3 right-3 w-10 h-10 opacity-90"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
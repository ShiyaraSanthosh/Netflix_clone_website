import React from 'react';
import Slider from 'react-slick'; 
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { data } from './Carousel';

const Treanding = () => {
  var settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: false,
          dots: false,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="bg-black">
      <div className="text-white px-30 py-8">
        <h1 className="font-semibold text-3xl">Trending Now</h1>
      </div>

      <div className="text-white px-30 pb-8">
        <Slider {...settings}>
          {data.map((i) => (
            <div key={i.id} className="p-0">
              <img
                src={i.Image}
                alt={`Trending ${i.id}`}
                className="w-50 h-69 object-center rounded-lg hover:scale-105 transition-transform duration-300 "
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Treanding;

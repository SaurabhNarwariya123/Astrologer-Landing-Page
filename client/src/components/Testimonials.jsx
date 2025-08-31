import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:3001/api/testimonials')
      .then(res => res.json())
      .then(data => {
        setTestimonials(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch testimonials:", err);
        setLoading(false);
      });
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } }
    ]
  };

  if (loading) return <div className="text-center py-12">Loading testimonials...</div>;

  return (
    <section className="py-16 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">What Our Clients Say</h2>
        <Slider {...settings}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className="p-4">
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 shadow-md h-full flex flex-col items-center">
                <img
                  src={testimonial.imageUrl}
                  alt={`Photo of ${testimonial.name}`}
                  className="w-20 h-20 rounded-full object-cover mb-4"
                  aria-hidden="false"
                />
                <p className="text-gray-600 dark:text-gray-300 italic mb-4">"{testimonial.feedback}"</p>
                <p className="font-semibold text-gray-800 dark:text-gray-100">{testimonial.name}</p>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Testimonials;
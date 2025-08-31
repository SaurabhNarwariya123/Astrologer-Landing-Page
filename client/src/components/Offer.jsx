import React from 'react';
import Countdown from 'react-countdown';

const Offer = () => {
  const offerDate = new Date();
  offerDate.setDate(offerDate.getDate() + 7);

  const renderer = ({ days, hours, minutes, seconds, completed }) => {
    if (completed) {
      return <span className="text-xl font-semibold text-red-500">Offer Expired!</span>;
    }
    return (
      <div className="flex justify-center space-x-4">
        <div className="text-center"><div className="text-2xl font-bold md:text-4xl text-white">{days}</div><div className="text-sm md:text-base text-gray-200">Days</div></div>
        <div className="text-center"><div className="text-2xl font-bold md:text-4xl text-white">{hours}</div><div className="text-sm md:text-base text-gray-200">Hours</div></div>
        <div className="text-center"><div className="text-2xl font-bold md:text-4xl text-white">{minutes}</div><div className="text-sm md:text-base text-gray-200">Minutes</div></div>
        <div className="text-center"><div className="text-2xl font-bold md:text-4xl text-white">{seconds}</div><div className="text-sm md:text-base text-gray-200">Seconds</div></div>
      </div>
    );
  };

  return (
    <section id="offer" className="bg-indigo-600 dark:bg-indigo-900 rounded-xl mx-4 md:mx-auto max-w-4xl mt-16 p-8 text-center text-white shadow-xl" aria-label="Limited-Time Offer">
      <h2 className="text-2xl md:text-4xl font-bold mb-4">Limited-Time Offer!</h2>
      <p className="mb-8 text-sm md:text-lg">Book your first session now and get an exclusive discount.</p>
      <Countdown date={offerDate} renderer={renderer} />
      <button className="mt-8 px-8 py-3 rounded-full bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 font-semibold shadow-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition" aria-label="Claim your discount now">
        Claim My Discount
      </button>
    </section>
  );
};

export default Offer;
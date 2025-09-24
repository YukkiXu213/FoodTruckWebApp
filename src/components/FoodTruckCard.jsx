import React from 'react';

const FoodTruckCard = ({ 
  truck, 
  onViewMenu = () => console.log(`Viewing menu for ${truck.name}`)
}) => {
  const { name, cuisine, description, rating, priceRange } = truck;

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {/* Truck Image */}
      <div className="h-48 bg-gray-200 relative overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
          <div className="text-white text-6xl">🚚</div>
        </div>
        <div className="absolute top-2 right-2 bg-yellow-400 text-black px-2 py-1 rounded text-sm font-bold">
          ⭐ {rating}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{name}</h3>
        <p className="text-gray-600 text-sm mb-2 font-semibold">{cuisine}</p>
        <p className="text-gray-700 text-sm mb-4">{description}</p>

        <div className="flex justify-between items-center mb-4">
          <span className="text-green-600 font-bold">{priceRange}</span>
          <span className="text-xs text-gray-500">Price Range</span>
        </div>

        <button
          onClick={() => onViewMenu(truck)}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition-colors duration-200"
        >
          View Menu
        </button>
      </div>
    </div>
  );
};

export default FoodTruckCard;

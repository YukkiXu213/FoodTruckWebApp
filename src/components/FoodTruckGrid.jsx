import React from 'react';
import FoodTruckCard from './FoodTruckCard';

const FoodTruckGrid = ({ trucks, onViewMenu }) => {
  return (
    <div className="container mx-auto px-4 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {trucks.map((truck) => (
          <FoodTruckCard
            key={truck.id}
            truck={truck}
            onViewMenu={onViewMenu}
          />
        ))}
      </div>
    </div>
  );
};

export default FoodTruckGrid;

import React from 'react';
import AppHeader from './components/AppHeader';
import FoodTruckGrid from './components/FoodTruckGrid';
import AppFooter from './components/AppFooter';
import { foodTrucks } from './data/foodTrucks';
import './app.css';

const FoodTruckApp = () => {
  const handleViewMenu = (truck) => {
    alert(`Opening menu for ${truck.name}! 🍽️`);
  };

  return (
    <div className="min-h-screen app-bg">
      <AppHeader
        title="Food Truck Favorites"
        subtitle="Discover the best mobile cuisine in your area! From authentic street tacos to gourmet desserts, these food trucks bring amazing flavors right to your neighborhood."
      />

      <FoodTruckGrid
        trucks={foodTrucks}
        onViewMenu={handleViewMenu}
      />

      <AppFooter
        message="🍕 Hungry for more? 🌮"
        submessage="Check back regularly as we add new food trucks to our favorites!"
      />
    </div>
  );
};

export default FoodTruckApp;

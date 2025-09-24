import React from 'react';

const AppHeader = ({ title, subtitle }) => {
  return (
    <>
      {/* Striped Awning */}
      <div className="relative">
        <div className="awning">
          {/* Scalloped edge */}
          <div className="scallops">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="scallop" />
            ))}
          </div>
        </div>
      </div>

      {/* Header Text */}
      <div className="text-center py-8">
        <h1 className="app-title">{title}</h1>
        <p className="text-xl text-gray-700 max-w-2xl mx-auto px-4">
          {subtitle}
        </p>
      </div>
    </>
  );
};

export default AppHeader;

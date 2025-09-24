import React from 'react';

const AppFooter = ({ message, submessage }) => {
  return (
    <div className="bg-red-600 text-white text-center py-6">
      <p className="text-lg font-semibold mb-2">{message}</p>
      <p className="text-sm opacity-90">{submessage}</p>
    </div>
  );
};

export default AppFooter;

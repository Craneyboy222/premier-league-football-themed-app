import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  return orientation === 'horizontal' ? (
    <hr className="border-gray-300 my-4" />
  ) : (
    <div className="border-l border-gray-300 mx-2" style={{ height: '100%' }}></div>
  );
};

export default Divider;

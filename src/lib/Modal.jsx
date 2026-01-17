import React  from 'react';

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
      <div className="fixed inset-0 flex w-full 
                      items-center justify-center
                      bg-black bg-opacity-50">
          <div className="bg-white rounded-lg w-[90%] md:w-[60%] 
                          shadow-lg p-6
                           relative">
              <button
                  className="absolute top-2 right-2
                             text-gray-500 hover:text-gray-700"
                  onClick={onClose}
              >
                  &#x2715; {/* Close button */}
              </button>
              {children}
          </div>
      </div>
  );
};

export default Modal ;

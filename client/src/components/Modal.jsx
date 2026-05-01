import React from 'react';

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden overflow-y-auto outline-none focus:outline-none">
      <div className="fixed inset-0 bg-black opacity-50" onClick={onClose}></div>
      <div className="relative w-full max-w-lg p-6 mx-auto bg-white rounded-xl shadow-2xl z-50">
        <div className="flex items-start justify-between mb-5 border-b pb-3">
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
          <button
            className="p-1 ml-auto bg-transparent border-0 text-gray-500 float-right text-3xl leading-none font-semibold outline-none focus:outline-none hover:text-red-500 transition"
            onClick={onClose}
          >
            <span className="block h-6 w-6 text-2xl -mt-1">×</span>
          </button>
        </div>
        <div className="relative flex-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;

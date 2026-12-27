
"use client";
import { useState } from "react";

export default function ProductModal({ name, image, price, children }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div onClick={() => setOpen(true)} className="cursor-pointer">
        {children}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white rounded-2xl p-5 w-full max-w-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className="float-right text-2xl"
            >
              ×
            </button>

            <img
              src={image}
              alt={name}
              className="w-full h-56 object-contain bg-[#F2F0F1] rounded-xl"
            />
            <h2 className="font-bold text-xl mt-3">{name}</h2>
            <p className="font-bold mt-2">{price}</p>
          </div>
        </div>
      )}
    </>
  );
}

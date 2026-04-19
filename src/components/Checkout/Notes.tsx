"use client";
import React from "react";

interface NotesProps {
  notes: string;
  setNotes: (val: string) => void;
}

const Notes = ({ notes, setNotes }: NotesProps) => {
  return (
    <div className="bg-white shadow-1 rounded-[10px] p-4 sm:p-8.5 mt-7.5">
      <h3 className="font-medium text-xl text-dark mb-5.5">
        Additional Notes
      </h3>
      <div>
        <label htmlFor="notes" className="block mb-2.5 text-dark-4">
          Order Notes <span className="text-dark-5 text-custom-sm">(optional)</span>
        </label>

        <textarea
          name="notes"
          id="notes"
          rows={5}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Notes about your order, e.g. special notes for delivery."
          className="rounded-md border border-gray-3 bg-gray-1 placeholder:text-dark-5 w-full p-5 outline-none duration-200 focus:border-transparent focus:shadow-input focus:ring-2 focus:ring-blue/20"
        ></textarea>
      </div>
    </div>
  );
};

export default Notes;

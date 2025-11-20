import React, { useState } from "react";
import dayjs from "dayjs";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

const DateTimeWidget = () => {
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [tempDate, setTempDate] = useState(dayjs());
  const [showPicker, setShowPicker] = useState(true);

  // Quick ranges
  const quickRanges = [
    { label: "Today", value: dayjs() },
    { label: "Last 7 Days", value: dayjs().subtract(7, "day") },
    { label: "This Month", value: dayjs().startOf("month") },
  ];

  const handleSet = () => {
    setSelectedDate(tempDate);
    setShowPicker(false);
  };

  const handleCancel = () => {
    setTempDate(selectedDate);
    setShowPicker(false);
  };

  const handleDateChange = (e) => {
    const newDate = dayjs(e.target.value);
    if (newDate.isSameOrAfter(dayjs(), "day")) {
      setTempDate(newDate);
    }
  };

  const handleTimeChange = (e) => {
    const [hours, minutes] = e.target.value.split(":");
    setTempDate(tempDate.hour(hours).minute(minutes));
  };

  return (
    <div className=" datetime-widget p-5 bg-gray-800 rounded-2xl w-80 text-center shadow-2xl border border-gray-700">
      {showPicker ? (
        <>
          <h2 className="text-lg font-semibold mb-4 text-white animate-fade">
            {tempDate.format("MMM YYYY")}
          </h2>

          {/* Date Input */}
          <input
            type="date"
            className="p-2 rounded-lg bg-gray-700 text-white w-full mb-3 outline-none transition focus:ring-2 focus:ring-blue-500"
            value={tempDate.format("YYYY-MM-DD")}
            min={dayjs().format("YYYY-MM-DD")}
            onChange={handleDateChange}
          />

          {/* Time Input */}
          <input
            type="time"
            className="p-2 rounded-lg bg-gray-700 text-white w-full mb-3 outline-none transition focus:ring-2 focus:ring-blue-500"
            value={tempDate.format("HH:mm")}
            onChange={handleTimeChange}
          />

          {/* Quick Range Buttons */}
          <div className="flex justify-between mb-4">
            {quickRanges.map((range) => (
              <button
                key={range.label}
                className="text-sm bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded-md transition-all"
                onClick={() => setTempDate(range.value)}
              >
                {range.label}
              </button>
            ))}
          </div>

          {/* Cancel and Set Buttons */}
          <div className="flex justify-between items-center">
            <button
              className="text-gray-300 hover:text-white transition"
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button
              className="text-blue-400 hover:text-blue-300 font-semibold transition"
              onClick={handleSet}
            >
              Set
            </button>
          </div>
        </>
      ) : (
        <div>
          <p className="text-lg font-semibold text-white">
            Selected: {selectedDate.format("DD MMM YYYY, hh:mm A")}
          </p>
          <button
            className="mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-md transition"
            onClick={() => setShowPicker(true)}
          >
            Change
          </button>
        </div>
      )}
    </div>
  );
};

export default DateTimeWidget;

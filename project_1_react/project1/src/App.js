import React from "react";
import DateTimeWidget from "./DateTimeWidget";
import ChartWidget from "./ChartWidget";
import MultiDocumentUpload from "./MultiDocumentUpload";
import FirebaseNotification from "./FirebaseNotification";
import './index.css';

function App() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-900 text-white">
      <DateTimeWidget />
      <ChartWidget/>
      <MultiDocumentUpload/>
      <FirebaseNotification/>
    </div>
  );
}

export default App;

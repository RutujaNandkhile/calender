import React, { useState } from "react";

const FirebaseNotification = () => {
  const [token, setToken] = useState(null);

  const requestPermission = () => {
    // DEMO ACTION
    setTimeout(() => {
      setToken("sample-demo-firebase-token-123456");
      alert("Notification permission granted!");
    }, 800);
  };

  const testNotification = () => {
    alert("Demo Notification Triggered!");
  };

  return (
    <div className="firebase-box">
      <h3>Firebase Push Notifications</h3>

      <button className="notify-btn" onClick={requestPermission}>
        Enable Notifications
      </button>

      {token && (
        <div className="token-box">
          <p><b>FCM Token:</b> {token}</p>
          <button className="test-btn" onClick={testNotification}>
            Send Test Notification
          </button>
        </div>
      )}
    </div>
  );
};

export default FirebaseNotification;

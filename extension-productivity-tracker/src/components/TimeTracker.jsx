import React, { useState, useEffect } from 'react';

const TimeTracker = () => {
  const [timeData, setTimeData] = useState({});

  useEffect(() => {
    chrome.storage.local.get(['timeData'], (result) => {
      if (result.timeData) setTimeData(result.timeData);
    });

    chrome.runtime.onMessage.addListener((message) => {
      if (message.type === 'UPDATE_TIME') {
        setTimeData(message.timeData);
      }
    });

    return () => {
      chrome.runtime.onMessage.removeAllListeners();
    };
  }, []);

  return (
    <div className="time-tracker-container">
      <h2>Time Spent on Websites</h2>
      <ul className="time-list">
        {Object.entries(timeData).map(([url, time]) => (
          <li key={url} className="time-item">
            {url}: {Math.floor(time / 60)}m {time % 60}s
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TimeTracker;
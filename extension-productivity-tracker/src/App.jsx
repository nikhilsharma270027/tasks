import React from 'react';
import Goals from './components/Goals';
import TimeTracker from './components/TimeTracker';
import Trends from './components/Trends';
import './App.css';

const App = () => {
  return (
    <div className="w-96 bg-gray-100">
      <h1 className="text-2xl font-bold text-center p-4 bg-blue-500 text-white">
        Productivity Tracker
      </h1>
      <Goals />
      <TimeTracker />
      <Trends />
    </div>
  );
};

export default App;
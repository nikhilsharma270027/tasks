import React, { useState, useEffect } from 'react';

const Goals = () => {
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState('');

  useEffect(() => {
    chrome.storage.local.get(['goals'], (result) => {
      if (result.goals) setGoals(result.goals);
    });
  }, []);

  const addGoal = () => {
    if (newGoal.trim()) {
      const updatedGoals = [...goals, { text: newGoal, completed: false }];
      setGoals(updatedGoals);
      chrome.storage.local.set({ goals: updatedGoals });
      setNewGoal('');
    }
  };

  const toggleGoal = (index) => {
    const updatedGoals = goals.map((goal, i) => 
      i === index ? { ...goal, completed: !goal.completed } : goal
    );
    setGoals(updatedGoals);
    chrome.storage.local.set({ goals: updatedGoals });
  };

  const deleteGoal = (index) => {
    const updatedGoals = goals.filter((_, i) => i !== index);
    setGoals(updatedGoals);
    chrome.storage.local.set({ goals: updatedGoals });
  };

  return (
    <div className="goals-container">
      <h2>Daily Goals</h2>
      <div className="goal-input-container">
        <input
          type="text"
          value={newGoal}
          onChange={(e) => setNewGoal(e.target.value)}
          className="goal-input"
          placeholder="Add a new goal"
        />
        <button onClick={addGoal} className="add-button">
          Add
        </button>
      </div>
      <ul className="goals-list">
        {goals.map((goal, index) => (
          <li key={index} className="goal-item">
            <input
              type="checkbox"
              checked={goal.completed}
              onChange={() => toggleGoal(index)}
              className="goal-checkbox"
            />
            <span className={goal.completed ? 'goal-text completed' : 'goal-text'}>
              {goal.text}
            </span>
            <button
              onClick={() => deleteGoal(index)}
              className="delete-button"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Goals;
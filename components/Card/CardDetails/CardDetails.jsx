import React, { useState, useEffect } from "react";
import { CreditCard, CheckSquare, Clock, Trash, Tag, X } from "react-feather";
import Editable from "../../Editable/Editable";
import Modal from "../../Modal/Modal";
import Label from "../../Label/Label";
import { v4 as uuidv4 } from "uuid";
import "./CardDetails.css";

export default function CardDetails({ card, bid, updateCard, removeCard, onClose }) {
  const colors = ["#61bd4f", "#f2d600", "#ff9f1a", "#eb5a46", "#c377e0"];
  const [values, setValues] = useState({ ...card });
  const [editingTitle, setEditingTitle] = useState(false);
  const [newTitle, setNewTitle] = useState(values.title);
  const [labelShow, setLabelShow] = useState(false);

  const handleTitleSubmit = () => {
    if (newTitle.trim() !== "") setValues(prev => ({ ...prev, title: newTitle }));
    setEditingTitle(false);
  };

  const addTask = taskText => {
    setValues(prev => ({
      ...prev,
      task: [...prev.task, { id: uuidv4(), task: taskText, completed: false }]
    }));
  };

  const removeTask = id => {
    setValues(prev => ({ ...prev, task: prev.task.filter(t => t.id !== id) }));
  };

  const toggleTask = id => {
    setValues(prev => ({
      ...prev,
      task: prev.task.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    }));
  };

  const deleteAllTasks = () => setValues(prev => ({ ...prev, task: [] }));

  const addTag = (tagName, color) => {
    setValues(prev => ({
      ...prev,
      tags: [...prev.tags, { id: uuidv4(), tagName, color }]
    }));
    setLabelShow(false);
  };

  const removeTag = id => {
    setValues(prev => ({ ...prev, tags: prev.tags.filter(t => t.id !== id) }));
  };

  const calculatePercent = () => {
    const total = values.task.length;
    if (total === 0) return 0;
    const completed = values.task.filter(t => t.completed).length;
    return Math.round((completed / total) * 100);
  };

  useEffect(() => {
    if (updateCard) updateCard(bid, values.id, values);
  }, [values]);

  return (
    <Modal onClose={onClose}>
      <div className="card-details">
        <div className="card-header">
          <CreditCard className="icon-md" />
          {editingTitle ? (
            <input
              autoFocus
              className="title-input"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              onBlur={handleTitleSubmit}
              onKeyPress={e => e.key === "Enter" && handleTitleSubmit()}
            />
          ) : (
            <h5 className="card-title" onClick={() => setEditingTitle(true)}>
              {values.title}
            </h5>
          )}
        </div>

        {/* Labels */}
        <h6>Labels</h6>
        <div className="labels">
          {values.tags.length ? (
            values.tags.map(tag => (
              <span key={tag.id} className="label" style={{ backgroundColor: tag.color }}>
                {tag.tagName.length > 10 ? tag.tagName.slice(0, 7) + "..." : tag.tagName}
                <X className="remove-icon" onClick={() => removeTag(tag.id)} />
              </span>
            ))
          ) : (
            <span className="no-label">No Labels</span>
          )}
        </div>

        {/* Checklists */}
        <div className="checklist-section">
          <div className="checklist-header">
            <div className="checklist-title">
              <CheckSquare className="icon-md" /> Check List
            </div>
            <button className="delete-btn" onClick={deleteAllTasks}>
              Delete all tasks
            </button>
          </div>

          <div className="progress-bar-wrapper">
            <div className="progress">
              <div className="progress-bar" style={{ width: `${calculatePercent()}%` }}>
                {calculatePercent()}%
              </div>
            </div>
          </div>

          <div className="task-list">
            {values.task.map(task => (
              <div key={task.id} className="task-item">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                />
                <span className={task.completed ? "strike" : ""}>{task.task}</span>
                <Trash className="remove-icon" onClick={() => removeTask(task.id)} />
              </div>
            ))}

            <Editable
              parentClass="add-task"
              name="Add Task"
              btnName="Add Task"
              onSubmit={addTask}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="card-actions">
          <button onClick={() => setLabelShow(true)}>
            <Tag className="icon-sm" /> Add Label
          </button>
          {labelShow && <Label colors={colors} addTag={addTag} tags={values.tags} onClose={setLabelShow} />}
          <button>
            <Clock className="icon-sm" /> Date
          </button>
          <button onClick={() => removeCard(bid, values.id)}>
            <Trash className="icon-sm" /> Delete Card
          </button>
        </div>
      </div>
    </Modal>
  );
}

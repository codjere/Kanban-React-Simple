import React, { useState, useEffect, useRef } from "react";
import Card from "../Card/Card";
import Editable from "../Editable/Editable";
import Dropdown from "../Dropdown/Dropdown";
import { MoreHorizontal } from "react-feather";
import { Droppable } from "@hello-pangea/dnd";
import "./Board.css";

export default function Board({ id, name, card, setName, addCard, removeBoard, updateCard, removeCard }) {
  const [editing, setEditing] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const inputRef = useRef(null);

  // Fokus otomatis saat edit title
  useEffect(() => {
    if (editing && inputRef.current) inputRef.current.focus();
  }, [editing]);

  // Klik di luar untuk menutup dropdown
  const boardRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = e => {
      if (boardRef.current && !boardRef.current.contains(e.target)) setDropdown(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="board" ref={boardRef}>
      <div className="board__top">
        {editing ? (
          <input
            ref={inputRef}
            className="title__input"
            type="text"
            value={name}
            onChange={e => setName(id, e.target.value)}
            onBlur={() => setEditing(false)}
            onKeyDown={e => e.key === "Enter" && setEditing(false)}
          />
        ) : (
          <p className="board__title" onClick={() => setEditing(true)}>
            {name || "New Board"}
            <span className="total__cards">{card.length}</span>
          </p>
        )}

        <div className="board__menu">
          <MoreHorizontal onClick={() => setDropdown(prev => !prev)} />
          {dropdown && (
            <Dropdown className="board__dropdown" onClose={() => setDropdown(false)}>
              <p onClick={() => removeBoard(id)}>Delete Board</p>
            </Dropdown>
          )}
        </div>
      </div>

      <Droppable droppableId={id.toString()}>
        {(provided) => (
          <div className="board__cards" ref={provided.innerRef} {...provided.droppableProps}>
            {card.map((c, index) => (
              <Card
                key={c.id}
                bid={id}
                id={c.id}
                index={index}
                title={c.title}
                tags={c.tags}
                card={c}
                updateCard={updateCard}
                removeCard={removeCard}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <div className="board__footer">
        <Editable
          name="Add Card"
          btnName="Add Card"
          placeholder="Enter Card Title"
          onSubmit={value => addCard(id, value)}
        />
      </div>
    </div>
  );
}

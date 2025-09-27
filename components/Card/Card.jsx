import React, { useState } from "react";
import { Draggable } from "@hello-pangea/dnd";
import { CheckSquare, MoreHorizontal } from "react-feather";
import Tag from "../Tags/Tag";
import CardDetails from "./CardDetails/CardDetails";
import "./Card.css";

const Card = ({ id, index, title, card, tags, bid, updateCard, removeCard }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const openDropdown = e => {
    e.stopPropagation(); // Prevent modal open
    setIsDropdownOpen(prev => !prev);
  };

  return (
    <Draggable draggableId={id.toString()} index={index}>
      {provided => (
        <>
          {isModalOpen && (
            <CardDetails
              card={card}
              bid={bid}
              updateCard={updateCard}
              removeCard={removeCard}
              onClose={closeModal}
            />
          )}

          <div
            className="card"
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            ref={provided.innerRef}
            onClick={openModal}
            aria-label={`Card: ${title}`}
          >
            {/* Card header */}
            <div className="card-header">
              <p className="card-title">{title}</p>
              <MoreHorizontal className="card-more" onClick={openDropdown} />
            </div>

            {/* Tags */}
            {tags?.length > 0 && (
              <div className="card-tags">
                {tags.map((tag, idx) => (
                  <Tag key={idx} tagName={tag.tagName} color={tag.color} />
                ))}
              </div>
            )}

            {/* Footer */}
            <div className="card-footer">
              {card.task?.length > 0 && (
                <div className="card-tasks">
                  <CheckSquare />
                  <span>
                    {card.task.filter(t => t.completed).length} / {card.task.length}
                  </span>
                </div>
              )}
            </div>

            {provided.placeholder}
          </div>
        </>
      )}
    </Draggable>
  );
};

export default Card;

import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "../components/Navbar/Navbar";
import Board from "../components/Board/Board";
import Editable from "../components/Editable/Editable";
import useLocalStorage from "use-local-storage";
import { DragDropContext } from "@hello-pangea/dnd";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [boards, setBoards] = useState(
    JSON.parse(localStorage.getItem("kanban-board")) || []
  );

  const defaultDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const [theme, setTheme] = useLocalStorage("theme", defaultDark ? "dark" : "light");
  const switchTheme = () => setTheme(theme === "light" ? "dark" : "light");

  const setBoardName = (id, title) => {
    const updated = boards.map(board => board.id === id ? { ...board, boardName: title } : board);
    setBoards(updated);
  };

  const addBoard = (title) => setBoards([...boards, { id: uuidv4(), boardName: title, card: [] }]);
  const removeBoard = (id) => setBoards(boards.filter(board => board.id !== id));

  const addCard = (boardId, title) => {
    const updated = boards.map(board => 
      board.id === boardId ? { ...board, card: [...board.card, { id: uuidv4(), title, tags: [], task: [] }] } : board
    );
    setBoards(updated);
  };

  const removeCard = (boardId, cardId) => {
    const updated = boards.map(board => 
      board.id === boardId ? { ...board, card: board.card.filter(c => c.id !== cardId) } : board
    );
    setBoards(updated);
  };

  const updateCard = (boardId, cardId, updatedCard) => {
    const updated = boards.map(board => 
      board.id === boardId 
        ? { ...board, card: board.card.map(c => c.id === cardId ? updatedCard : c) }
        : board
    );
    setBoards(updated);
  };

  const onDragEnd = ({ source, destination }) => {
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const sourceBoard = boards.find(b => b.id.toString() === source.droppableId);
    const destBoard = boards.find(b => b.id.toString() === destination.droppableId);
    const movingCard = sourceBoard.card[source.index];

    const updated = boards.map(board => {
      if (board.id === sourceBoard.id) return { ...board, card: board.card.filter((_, i) => i !== source.index) };
      if (board.id === destBoard.id) {
        const newCards = [...board.card];
        newCards.splice(destination.index, 0, movingCard);
        return { ...board, card: newCards };
      }
      return board;
    });

    setBoards(updated);
  };

  useEffect(() => {
    localStorage.setItem("kanban-board", JSON.stringify(boards));
  }, [boards]);

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="App" data-theme={theme}>
        <Navbar switchTheme={switchTheme} />
        <div className="boards-wrapper">
          {boards.map(board => (
            <Board
              key={board.id}
              id={board.id}
              name={board.boardName}
              card={board.card}
              setName={setBoardName}
              addCard={addCard}
              removeCard={removeCard}
              removeBoard={removeBoard}
              updateCard={updateCard}
            />
          ))}
          <Editable
            className="add-board"
            name="Add Board"
            btnName="Add Board"
            placeholder="Enter Board Title"
            onSubmit={addBoard}
          />
        </div>
      </div>
    </DragDropContext>
  );
}

export default App;

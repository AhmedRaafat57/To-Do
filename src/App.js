import "./App.css";
import ToDoComponent from "./ToDO/ToDoComponent";
import { useState } from "react";
import { ToDoContext } from "./context/todocontext";
import { v4 as uuidv4 } from "uuid";

const initialtodo = [
  {
    id: uuidv4(),
    title: "Task 1",
    details: "Details of Task 1 ",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: "Task 2",
    details: "Details of Task 2",
    isCompleted: false,
  },
];
function App() {
  const [todoos, settodoos] = useState(initialtodo);
  return (
    <ToDoContext.Provider value={{ todoos, settodoos }}>
      <div style={{ height: "100vh", backgroundColor: "rgb(0, 3, 37)" }}>
        <ToDoComponent />
      </div>
    </ToDoContext.Provider>
  );
}

export default App;

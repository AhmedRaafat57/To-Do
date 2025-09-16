// import { Container } from "@mui/material";
// import AddComponent from "./AddComponent";
import { useEffect } from "react";
import TaskComponent from "./TaskComponent";
import Typography from "@mui/material/Typography";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { Button, Input } from "@mui/material";
import React from "react";
import "./ToDo.css";
import { v4 as uuidv4 } from "uuid";
import { ToDoContext } from "../context/todocontext";

export default function TO_DO_Component() {
  const { todoos, settodoos } = React.useContext(ToDoContext);
  const [tasks, setTasks] = React.useState("");
  const [displayedTodosType, setDisplayedTodosType] = React.useState("all"); //////////////////////////

  ///////////filter: all, completed, uncompleted
  const filteredTodos = todoos.filter((t) => {
    if (displayedTodosType === "completed") return t.isCompleted;
    if (displayedTodosType === "non-completed") return !t.isCompleted;
    return true; // في حالة "all"
  });

  const todosJsx = filteredTodos.map((t) => (
    <TaskComponent key={t.id} todo={t} />
  ));

  // filter function//////////////////////////////////////
  function handleChangeType(e) {
    setDisplayedTodosType(e.target.value);
  }

  /////////////////////////////////////////////////

  function handleClick() {
    if (tasks === "") {
      return;
    }
    const newTask = {
      id: uuidv4(),
      title: tasks,
      details: "New Task Details",
      isCompleted: false,
    };
    settodoos([...todoos, newTask]);
    localStorage.setItem("todo", JSON.stringify([...todoos, newTask]));
    setTasks("");
  }
  function handleChange(e) {
    setTasks(e.target.value);
  }
  ///////////////////////////////////ONLOAD..................
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("todo")) ?? [];
    settodoos(data);
  }, [settodoos]);

  return (
    <div className="main">
      <div className="main_div">
        <div className="main_content">
          <Typography
            variant="h3"
            component=""
            sx={{
              fontWeight: "normal",
              fontFamily: "Robotoo",
              marginBottom: 2,
              marginTop: 2,
            }}
          >
            To-Do List
          </Typography>

          {/*  filter */}
          <ToggleButtonGroup
            exclusive
            onChange={handleChangeType}
            value={displayedTodosType}
            aria-label="text alignment"
            style={{ marginBottom: "20px" }}
          >
            <ToggleButton value="all" aria-label="left aligned">
              All
            </ToggleButton>
            <ToggleButton value="completed" aria-label="centered">
              Completed
            </ToggleButton>
            <ToggleButton value="non-completed" aria-label="right aligned">
              UnCompleted
            </ToggleButton>
          </ToggleButtonGroup>

          {/* tasks //////////////////////////////////////////////////////////////////*/}
          <div
            style={{
              height: "50vh",
              overflow: "scroll",
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              marginBottom: "15px",
            }}
          >
            <div
              style={{
                marginBottom: "20px",
              }}
            >
              {todosJsx}
            </div>
          </div>

          {/* field/////////////////////////////////////////////////////////////////// */}
          <div style={{ marginBottom: "20px" }}>
            <div>
              <form onSubmit={(e) => e.preventDefault()}>
                <Input
                  autoFocus
                  value={tasks}
                  placeholder="Add a task"
                  onChange={handleChange}
                />
                <Button
                  type="submit"
                  onClick={handleClick}
                  disabled={tasks === ""}
                >
                  Add
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

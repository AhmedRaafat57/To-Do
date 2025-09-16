import IconButton from "@mui/material/IconButton";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import Typography from "@mui/material/Typography";
import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Box from "@mui/material/Box";
import { ToDoContext } from "../context/todocontext";
///////dialog box import
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
////////////////////
import TextField from "@mui/material/TextField";

function SelectActionCard({ todo }) {
  const [open, setOpen] = React.useState(false);
  const [update, setUpdate] = React.useState(false);
  const { todoos, settodoos } = React.useContext(ToDoContext);
  function handleComplete() {
    const newTodoos = todoos.map((t) => {
      if (t.id === todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    settodoos(newTodoos);
    localStorage.setItem("todo", JSON.stringify([...newTodoos]));
  }
  // Delete Function///////////////////////////////////////////////////////
  function handleDelete() {
    setOpen(true);
  }
  function handleDeleteDisagree() {
    setOpen(false);
  }
  function handleDeleteAgree() {
    const newTodoos = todoos.filter((t) => t.id !== todo.id);
    settodoos(newTodoos);
    localStorage.setItem("todo", JSON.stringify(newTodoos));
    setOpen(false);
  }
  /////////////////////////////////////////////////////////////////////////

  ////////////////////////////handleUpdate.
  function handleUpdate() {
    setUpdate(true);
  }
  function handleUpdateClose() {
    setUpdate(false);
  }
  function handleSubmit(e) {
    e.preventDefault();
    const newTodoos = todoos.map((t) => {
      if (t.id === todo.id) {
        return {
          ...t,
          title: e.target.elements.title.value,
          details: e.target.elements.details.value,
        };
      }
      return t;
    });
    settodoos(newTodoos);
    localStorage.setItem("todo", JSON.stringify(newTodoos));
    setUpdate(false);
  }

  ////////////////////////////handleUpdate.

  return (
    //// delete dialog box
    <>
      <Dialog
        onClose={handleDeleteDisagree}
        open={open}
        slots={{}}
        keepMounted
        aria-describedby="alert-dialog-slide-description"
      >
        <DialogTitle>
          {"Are you sure you want to delete this task?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-slide-description">
            This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteDisagree}>Cancel</Button>
          <Button onClick={handleDeleteAgree}>Delete</Button>
        </DialogActions>
      </Dialog>
      {/* /////delete dialog box */}
      {/* Update dialog Box */}
      <Dialog open={update} onClose={handleUpdateClose}>
        <DialogTitle>Update</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are You Sure You Want To Update This Task ? This action cannot be
            undone.
          </DialogContentText>
          <form id="subscription-form" onSubmit={handleSubmit}>
            <TextField
              autoFocus
              required
              margin="dense"
              id="title"
              name="title"
              label="Title"
              type="text"
              fullWidth
              variant="standard"
              defaultValue={todo.title}
            />
            <TextField
              autoFocus
              required
              margin="dense"
              id="details"
              name="details"
              label="Details"
              type="text"
              fullWidth
              variant="standard"
              defaultValue={todo.details}
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateClose}>Cancel</Button>
          <Button value={todo.title} type="submit" form="subscription-form">
            Submit
          </Button>
        </DialogActions>
      </Dialog>
      {/* Update dialog Box */}

      <Card
        className="task_card"
        sx={{
          height: "100%",
          width: "350px",
          backgroundColor: "rgb(0, 2, 71)",
          color: "white",
          marginBottom: 2,
          marginTop: 2,
        }}
      >
        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
            }}
          >
            <Box>
              <Typography
                variant="h4"
                style={{
                  textDecoration: todo.isCompleted ? "line-through" : "none",
                }}
                sx={{
                  fontSize: 16,
                  fontFamily: "Robotoo",
                  fontWeight: "900",
                }}
              >
                {todo.title}
              </Typography>
              <Typography
                variant="h6"
                sx={{ fontSize: 12, fontFamily: "Robotoo" }}
              >
                {todo.details}
              </Typography>
            </Box>

            {/* Right Side (Icon Group) */}
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton
                style={{
                  backgroundColor: todo.isCompleted ? "green" : "white",
                  border: "1px solid green",
                }}
                aria-label="complete"
                onClick={() => handleComplete(todo.id)}
              >
                <TaskAltIcon
                  style={{ color: todo.isCompleted ? "white" : "green" }}
                />
              </IconButton>
              <IconButton
                sx={{ backgroundColor: "white", border: "1px solid blue" }}
                aria-label="edit"
                onClick={handleUpdate}
              >
                <ModeEditIcon sx={{ color: "blue" }} />
              </IconButton>
              <IconButton
                sx={{ backgroundColor: "white", border: "1px solid red" }}
                aria-label="delete"
                onClick={() => handleDelete(todo.id)}
              >
                <DeleteOutlineOutlinedIcon sx={{ color: "red" }} />
              </IconButton>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </>
  );
}

export default SelectActionCard;

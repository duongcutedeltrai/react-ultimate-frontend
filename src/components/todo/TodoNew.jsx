import { useState } from "react";

const TodoNew = (props) => {
  //useState Hook
  //syntax: const [state, setState] = useState(initialState)
  const [valueInput, setValueInput] = useState("");

  const { addNewTodo } = props;

  const handleClick = () => {
    // if (valueInput != '') {
    //   addNewTodo(valueInput) khi add ma ko co value thi ko add
    // }
    if (valueInput !== "") {
      addNewTodo(valueInput)
    }
    setValueInput("") //sau khi nhan nut add them value vao newtodo thi thanh input xoa value
  };

  const handleOnchange = (name) => {
    setValueInput(name);
  };

  // const handleChange = (e) => {
  //   console.log(e.target.value);
  // };

  // addNewTodo('hellos')
  return (
    <div>
      <input
        type="text"
        // c1 de event
        // onChange={(event) => {
        //   console.log(event.target.value);
        // }}
        onChange={(event) => {
          handleOnchange(event.target.value);
        }}
        //c2 de goi cai event
        value={valueInput}
        placeholder="Enter your task"
      />

      <button
        style={{ cursor: "pointer" }}
        onClick={handleClick}
      >
        Add
      </button>
    </div>
  );
};

export default TodoNew;

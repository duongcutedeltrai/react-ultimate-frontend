const TodoData = (props) => {
  //props cua chungs ta la 1 object
  const { todoList, deleteTodo } = props; //destructuring object

  const handleClickDelete = (id) => {
    deleteTodo(id)
  }

  return (
    <div className="todo-data">

      {todoList.map((item, index) => {
        return (
          <div className="todo-item" key={item.id}>
            <div>{item.name}</div>
            <button
              style={{ cursor: "pointer" }}
              onClick={() => { handleClickDelete(item.id) }}
            >delete
            </button>
          </div>
        )
      })}
    </div>
  );
};

export default TodoData;
//chu yeu dung dau ngoac nhon cho jsx
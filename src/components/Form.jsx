
const Form = ({ handlechange, task, addTask }) => {
  return (
    <div>
      <form onSubmit={addTask}>
        <input
          type="text"
          value={task}
          placeholder="Agregar un nuevo elemento..."
          onChange={handlechange}
        />
        <button type="submit">Agregar</button>
      </form>
    </div>
  );
};

export { Form };

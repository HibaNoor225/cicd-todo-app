import { DragDropContext, Droppable } from "@hello-pangea/dnd";
import { fireEvent, render, screen } from "@testing-library/react";
import TodoItem from "../TodoItem";

const mockedTask = {
  id: "1234",
  name: "compras",
  isCompleted: false,
};

const markAsCompleted = jest.fn();
const deleteTodo = jest.fn();

function renderTodoItem(task = mockedTask) {
  return render(
    <DragDropContext onDragEnd={() => {}}>
      <Droppable droppableId="test-list">
        {(provided) => (
          <div ref={provided.innerRef} {...provided.droppableProps}>
            <TodoItem
              task={task}
              index={0}
              markAsCompleted={markAsCompleted}
              deleteTask={deleteTodo}
            />
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}

describe("Todo Item", () => {
  beforeEach(() => {
    renderTodoItem();
  });

  afterEach(() => {
    markAsCompleted.mockClear();
    deleteTodo.mockClear();
  });

  test("should mark as completed when clicked on checkbox", () => {
    const checkbox = screen.getByLabelText(mockedTask.name);
    fireEvent.click(checkbox);

    expect(markAsCompleted).toHaveBeenCalledTimes(1);
    expect(markAsCompleted).toHaveBeenCalledWith(mockedTask.id);
  });

  test("should delete task when click on delete button", () => {
    const deleteBtn = screen.getByTestId("delete-btn");
    fireEvent.click(deleteBtn);

    expect(deleteTodo).toHaveBeenCalledTimes(1);
    expect(deleteTodo).toHaveBeenCalledWith(mockedTask.id);
  });
});
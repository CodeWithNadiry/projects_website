import { useRef } from "react";
import Modal from "./Modal";
import Input from "./Input";
const NewProject = ({ onAdd, onCancel }) => {
  const modal = useRef();
  const titleRef = useRef();
  const descriptionRef = useRef();
  const dueDateRef = useRef();

  function handleSave() {
    const enteredTitle = titleRef.current.value;
    const enteredDescription = descriptionRef.current.value;
    const enteredDueDate = dueDateRef.current.value;

    if (
      enteredTitle.trim() === "" ||
      enteredDescription.trim() === "" ||
      enteredDueDate.trim() === ""
    ) {
      modal.current.open();
      return;
    }

    onAdd({
      title: enteredTitle,
      description: enteredDescription,
      dueDate: enteredDueDate
    })
  }
  return (
    <>
      <Modal ref={modal} label="Close">
        <h2>Invalid Input</h2>
        <p className="text-stone-900 font-medium mb-4">
          Oops ... looks like you forgot to enter a value.
        </p>
        <p className="text-stone-900 font-medium mb-4">
          Please make sure you provide the valid value for every input field.
        </p>
      </Modal>
      <div className="w-140 mt-16">
        <menu className="flex items-center justify-end gap-4 my-4">
          <li>
            <button
              className="text-stone-800 hover:text-stone-950"
              onClick={onCancel}
            >
              Cancel
            </button>
          </li>
          <li>
            <button className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950" onClick={handleSave}>
              Save
            </button>
          </li>
        </menu>
        <Input type="text" ref={titleRef} label={"Title"} />
        <Input
          type="text"
          ref={descriptionRef}
          label={"Description"}
          textarea
        />
        <Input type="date" ref={dueDateRef} label={"Due Date"} />
      </div>
    </>
  );
};

export default NewProject;

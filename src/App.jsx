import { useMemo, useReducer } from "react";
import SidebarProjects from "./SidebarProjects";
import { initialState, projectsReducer } from "./store/projects-reducer";
import SelectedProject from "./SelectedProject";
import NewProject from "./NewProject";
import NoProjectSelected from "./NoProjectSelected";

const App = () => {
  const [state, dispatch] = useReducer(projectsReducer, initialState);

  const selectedProject = useMemo(
    () =>
      state.projects.find((project) => project.id === state.selectedProjectId),
    [state.projects, state.selectedProjectId]
  );

  const selectedProjectTask = useMemo(
    () =>
      state.tasks.filter((task) => task.projectId === state.selectedProjectId),
    [state.tasks, state.selectedProjectId]
  );

  function handleAddProject(projectData) {
    dispatch({
      type: "ADD_PROJECT",
      payload: {
        id: Math.random(),
        ...projectData,
      },
    });
  }
  function handleSelectProject(id) {
    dispatch({ type: "SELECT_PROJECT", payload: id });
  }

  function handleAddTask(text) {
    dispatch({
      type: "ADD_TASK",
      payload: {
        id: Math.random(),
        text,
        projectId: state.selectedProjectId,
      },
    });
  }

  let content = (
    <SelectedProject
      project={selectedProject}
      tasks={selectedProjectTask}
      onAddTask={handleAddTask}
      onDeleteTask={(id) => dispatch({ type: "DELETE_TASK", payload: id })}
      onDelete={() => dispatch({ type: "DELETE_PROJECT" })}
    />
  );

  if (state.selectedProjectId === null) {
    content = (
      <NewProject
        onAdd={handleAddProject}
        onCancel={() => dispatch({ type: "CANCEL_ADD_PROJECT" })}
      />
    );
  } else if (state.selectedProjectId === undefined) {
    content = (
      <NoProjectSelected
        onStartAddProject={() => dispatch({ type: "START_ADD_PROJECT" })}
      />
    );
  }
  return (
    <div className="h-screen my-8 flex gap-4">
      <SidebarProjects
        onStartAddProject={() => dispatch({ type: "START_ADD_PROJECT" })}
        projects={state.projects}
        selectedProjectId={state.selectedProjectId}
        onSelectProject={handleSelectProject}
      />
      {content}
    </div>
  );
};

export default App;

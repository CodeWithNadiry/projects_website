export const initialState = {
  selectedProjectId: undefined,
  projects: [],
  tasks: [],
};

export function projectsReducer(state, action) {
  switch (action.type) {
    case "START_ADD_PROJECT":
      return { ...state, selectedProjectId: null };

    case "CANCEL_ADD_PROJECT":
      return { ...state, selectedProjectId: undefined };

    case "ADD_PROJECT":
      return {
        ...state,
        selectedProjectId: undefined,
        projects: [...state.projects, action.payload],
      };

    case "SELECT_PROJECT":
      return {
        ...state,
        selectedProjectId: action.payload,
      };

    case "DELETE_PROJECT":
      return {
        ...state,
        selectedProjectId: undefined,
        projects: state.projects.filter(
          (project) => project.id !== state.selectedProjectId
        ),
        tasks: state.tasks.filter(
          (task) => task.projectId !== state.selectedProjectId
        ),
      };

    case "ADD_TASK":
      return {
        ...state,
        tasks: [action.payload, ...state.tasks],
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };

    default:
      return state;
  }
}

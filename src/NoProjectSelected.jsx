import noProjectImg from './assets/no-projects.png'
import Button from './Button';
const NoProjectSelected = ({onStartAddProject}) => {
  return (
    <div className="mt-24 text-center w-2/3">
      <img
        src={noProjectImg}
        alt="An empty task line"
        className="w-16 h-16 object-contain mx-auto"
      />
      <h2>
        No Project Selected
      </h2>
      <p className="text-stone-400 mb-4">
        Select a project or get started with a new one
      </p>
      <p className="mt-8">
        <Button onClick={onStartAddProject}>Create new project</Button>
      </p>
    </div>
  );
};

export default NoProjectSelected;
// import type { Route } from "./+types/home";

// export function loader() {
//   return { name: "React Router" };
// }

// export default function Home({ loaderData }: Route.ComponentProps) {
//   return (
//     <div className="text-center p-4">
//       <h1 className="text-2xl">Hello, {loaderData.name}</h1>
//       <a
//         className="block mt-2 text-blue-500 underline hover:text-blue-600"
//         href="https://reactrouter.com/docs"
//       >
//         React Router Docs
//       </a>
//     </div>
//   );
// }

import { AddProject } from '../components/AddProject';
import { useActions, useAllTasks, useAllProjects } from '../store';
import type { Route } from '../+types/root';
import { NavLink } from 'react-router';

export function loader() {
  return { name: 'React' };
}

interface Project {
  name: string;
}

interface ProjectProps {
  goToTasks: () => void;
}

export default function Project({ loaderData }: Route.ComponentProps) {
  //{ loaderData }: Route.ComponentProps

  const { updateSelectedProject, removeProject } = useActions();
  const allTasks = useAllTasks();
  const projects = useAllProjects();

  const handleClick = (projectName: string) => {
    updateSelectedProject(projectName);
    // goToTasks();
  };

  const projectWithStats = projects.map((project) => {
    const stats = allTasks
      .filter((task) => task.project === project)
      .reduce(
        (acc, task) => {
          return {
            all: acc.all + 1,
            completed: acc.completed + (task.completedStatus ? 1 : 0),
            pending: acc.pending + (task.completedStatus ? 0 : 1),
          };
        },
        { all: 0, pending: 0, completed: 0 }
      );
    return {
      name: project,
      stats,
    };
  });

  return (
    <div>
      <AddProject />
      {projectWithStats.map((project) => (
        <div key={project.name}>
          <h3>{project.name}</h3>
          {/* <button onClick={() => handleClick(project.name)}>Go to {project.name} Tasks</button><br /> */}
          <NavLink to='/tasks' onClick={() => handleClick(project.name)}>
            Go to {project.name} Tasks
          </NavLink>
          <br />
          <button onClick={() => removeProject(project.name)}>
            Delete Project
          </button>
          <p>
            Stats: Total tasks = {project.stats.all} <br />
            Pending tasks = {project.stats.pending}
            <br />
            Completed tasks = {project.stats.completed}
          </p>
          <br />
        </div>
      ))}
    </div>
  );
}

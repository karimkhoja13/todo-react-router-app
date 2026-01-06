import { AddProject } from '../components/AddProject';
import { useActions, useAllTasks, useAllProjects } from '../store';
import type { Route } from '../+types/root';
import { NavLink } from 'react-router';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

interface Project {
  name: string;
}

interface ProjectProps {
  goToTasks: () => void;
}

export default function Project() {
  const queryClient = useQueryClient();
  const {
    data: projects,
    isLoading: projectsLoading,
    error: projectsError,
  } = useQuery<string[]>({
    queryKey: ['projects'],
    queryFn: () =>
      fetch('http://localhost:3000/projects').then((res) => res.json()),
  });

  const {
    data: todos,
    isLoading: todosLoading,
    error: todosError,
  } = useQuery({
    queryKey: ['todos'],
    queryFn: () =>
      fetch('http://localhost:3000/todos').then((res) => res.json()),
  });
  const deleteMutation = useMutation({
    mutationFn: (projectName: string) => {
      return fetch(`http://localhost:3000/projects/${projectName}`, {
        method: 'DELETE',
      }).then((res) => res.json());
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      queryClient.invalidateQueries({ queryKey: ['todos']});
    },
  });
  const { updateSelectedProject, removeProject } = useActions();

  if (projectsLoading || todosLoading) return <p>Loading...</p>;
  if (projectsError || todosError) return <p>Something went wrong</p>;

  const handleClick = (projectName: string) => {
    updateSelectedProject(projectName);
  };

  const projectWithStats = projects?.map((project) => {
    const stats = todos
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
          <NavLink
            to={`/todos/${project.name}`}
            onClick={() => handleClick(project.name)}
          >
            Go to {project.name} Tasks
          </NavLink>
          <br />
          <button
            onClick={() => {
              deleteMutation.mutate(project.name);
            }}
          >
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

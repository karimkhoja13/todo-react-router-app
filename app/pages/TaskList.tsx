import { useState } from 'react';
import { type Task, TaskItem } from '../components/TaskItem';
import { FilterGroup } from '../components/FilterGroup';
import { useActions, useSelectedProject, useTasks } from '../store';
import type { Route } from './+types/TaskList';
import { NavLink } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';
import { AddTask } from '~/components/AddTask';

export type FilterValues = 'all' | 'pending' | 'completed';

export default function TaskList() {
  const [selectedFilter, setSelectedFilter] = useState<FilterValues>('all');
  const project = useSelectedProject();

  let params = useParams();

  const selectedProject: string = params.projectName || '';

  const {
    data: todos,
    isLoading: todosLoading,
    error: todosError,
  } = useQuery({
    queryKey: ['todos', params.projectName],
    queryFn: () =>
      fetch('http://localhost:3000/todos/' + selectedProject).then((res) =>
        res.json()
      ),
  });
  // const { updateSelectedProject, removeProject } = useActions();

  if (todosLoading) return <p>Loading...</p>;
  if (todosError) return <p>Something went wrong</p>;

  const tasksFilteredByStatus = todos.filter((task: Task): boolean => {
    switch (selectedFilter) {
      case 'all':
        return true;
      case 'pending':
        return task.completedStatus === false;
      case 'completed':
        return task.completedStatus === true;
    }
  });

  return (
    <div>
      <h1>Project from useParams: {selectedProject}</h1>
      <h2>{project} Tasks</h2>

      <FilterGroup
        selectedFilter={selectedFilter}
        onFilter={setSelectedFilter}
      />
      
      <hr />
      
      <AddTask selectedProject={selectedProject} />

      <ul>
        {tasksFilteredByStatus.map((task) => (
          <TaskItem task={task} />
        ))}
      </ul>

      <NavLink to='/'>Back to Projects List</NavLink>
    </div>
  );
}

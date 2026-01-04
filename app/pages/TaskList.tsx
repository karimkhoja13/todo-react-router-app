import { useState } from 'react';
import { type Task, TaskItem } from '../components/TaskItem';
import { FilterGroup } from '../components/FilterGroup';
import { useActions, useSelectedProject, useTasks } from '../store';
import type { Route } from './+types/TaskList';
import { NavLink } from 'react-router';
import { useQuery } from '@tanstack/react-query';

export type FilterValues = 'all' | 'pending' | 'completed';

export function loader() {
  return { name: 'React' };
}

export default function TaskList({ loaderData }: Route.ComponentProps) {

  const [selectedFilter, setSelectedFilter] = useState<FilterValues>('all')
  // const tasks = useTasks();
  const project = useSelectedProject();

  const {
    data: todos,
    isLoading: todosLoading,
    error: todosError,
  } = useQuery({
    queryKey: ['todos'],
    queryFn: () =>
      fetch('http://localhost:3000/todos').then((res) => res.json()),
  });
  const { updateSelectedProject, removeProject } = useActions();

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
      <h2>{project} Tasks</h2>

      <FilterGroup
        selectedFilter={selectedFilter}
        onFilter={setSelectedFilter}
      />

      <ul>
        {tasksFilteredByStatus.map((task) => (
          <TaskItem task={task} />
        ))}
      </ul>

      <NavLink to='/'>Back to Projects List</NavLink>
    </div>
  );
}

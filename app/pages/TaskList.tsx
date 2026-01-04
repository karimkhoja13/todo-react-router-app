import { useState } from 'react';
import { type Task, TaskItem } from '../components/TaskItem';
import { FilterGroup } from '../components/FilterGroup';
import { useSelectedProject, useTasks } from '../store';
import type { Route } from './+types/TaskList';
import { NavLink } from 'react-router';

export type FilterValues = 'all' | 'pending' | 'completed';

export function loader() {
  return { name: 'React' };
}

interface TaskListProps {
  goToProjects: () => void;
}

export default function TaskList({ loaderData }: Route.ComponentProps) {
  // { goToProjects }: TaskListProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterValues>('all');

  const tasks = useTasks();
  const project = useSelectedProject();

  const tasksFilteredByStatus = tasks.filter((task: Task): boolean => {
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
        {tasksFilteredByStatus.map((t) => (
          <TaskItem task={t} />
        ))}
      </ul>

      <NavLink to='/'>Back to Projects List</NavLink>
    </div>
  );
}

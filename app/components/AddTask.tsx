import { useState } from 'react';
import { useActions, useSelectedProject } from '../store';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Task } from './TaskItem';

export function AddTask({ selectedProject }: { selectedProject: string }) {
  const queryClient = useQueryClient();
  const createMutation = useMutation({
    mutationFn: (newItem: {
      name: string;
      completedStatus: boolean;
      project: string;
    }) => {
      return fetch('http://localhost:3000/todos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem),
      }).then((res) => res.json());
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  const [newTaskName, setNewTaskName] = useState('');
  const [selectedProj, setSelectedProj] = useState(selectedProject);

  const { addTask } = useActions();
  const project = useSelectedProject();

  const handleClick = () => {
    if (!newTaskName.trim()) return;
    // addTask(newTaskName);
    setNewTaskName('');
  };

  {
    /* Input to add tasks */
  }
  return (
    <div>
      <input
        type='text'
        placeholder='New task'
        value={newTaskName}
        onChange={(e) => setNewTaskName(e.target.value)}
      />
      {/* <button onClick={handleClick}>Add Task to {project}</button> */}
      <button
        onClick={() => {
          createMutation.mutate({
            name: newTaskName,
            completedStatus: false,
            project: selectedProject,
          });
        }}
      >
        Add Todo to {selectedProject}
      </button>
    </div>
  );
}

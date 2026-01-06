import { useState } from 'react';
import { useActions } from '../store';
import { useMutation, useQueryClient } from '@tanstack/react-query';

export function AddProject() {
  const queryClient = useQueryClient();
  const createMutation = useMutation({
    mutationFn: (newProjectName: string) => {
      return fetch('http://localhost:3000/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newProjectName}),
      });
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
  const [newProject, setNewProject] = useState('');

  // const { addProject } = useActions();

  const handleClick = () => {
    // addProject(newProject);
    setNewProject('');
  };
  return (
    <div>
      <input
        type='text'
        placeholder='New Project'
        value={newProject}
        onChange={(e) => setNewProject(e.target.value)}
      ></input>
      <button
        type='submit'
        onClick={() => {
          createMutation.mutate(newProject);
        }}
      >
        Add Project
      </button>
    </div>
  );
}

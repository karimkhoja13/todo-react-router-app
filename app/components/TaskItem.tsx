import { useMutation } from "@tanstack/react-query";
import { useActions } from "../store";

export interface Task {
  id: string;
  name: string;
  completedStatus: boolean;
  project: string;
}

interface TaskItemProps {
  task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
  const updateMutation = useMutation({
    mutationFn: (updatedItem: {id: string, completedStatus: boolean}) => {
      return fetch(`http://localhost:3000/todos/${updatedItem.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completedStatus: updatedItem.completedStatus })
      }).then(res => res.json())
    }
  })
  const deleteMutation = useMutation({
    mutationFn: (id: string) => {
      return fetch(`http://localhost:3000/todos/${id}`, {
        method: 'DELETE'
      }).then(res => res.json())
    }
  })
  const { toggleTask, removeTask } = useActions();
  return (
    <li
      style={{ color: task.completedStatus ? 'black' : 'red' }}
      key={task.name}
    >
      <label>
        <input
          type='checkbox'
          checked={task.completedStatus}
          onChange={() => {
          updateMutation.mutate({
            id: task.id,
            completedStatus: !task.completedStatus
          });
        }}
        />{' '}
        {task.name} {task.completedStatus ? '(Completed)' : '(Pending)'} -{' '}
        {task.project}
      </label>{' '}
      <button onClick={() => {
        deleteMutation.mutate(task.id);
      }}>🗑️</button>
    </li>
  );
}

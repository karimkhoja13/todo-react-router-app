import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/Project.tsx'),
  route('/todos/:projectName', 'pages/TaskList.tsx'),
] satisfies RouteConfig;

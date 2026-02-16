import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2>Admin Portal</h2>
      <nav className="nav flex-column">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/users">Users</NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;

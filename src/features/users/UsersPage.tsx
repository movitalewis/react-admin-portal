import { useEffect, useState } from 'react';
import { fetchUsers, type User } from '../../api/services/userService';
import Loader from '../../components/feedback/Loader';
import ErrorState from '../../components/feedback/ErrorState';
import EmptyState from '../../components/feedback/EmptyState';

const UsersPage = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers()
      .then(setUsers)
      .catch(() => setError('Failed to load users'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  if (error) return <ErrorState message={error} />;
  if (!users.length) return <EmptyState message="No users found" />;

  return (
    <div className="container mt-3">
      <h2>Users</h2>
      <ul className="list-group">
        {users.map((u) => (
          <li key={u.id} className="list-group-item">
            {u.name} - {u.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UsersPage;

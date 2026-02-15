import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useUsers } from './hooks/useUsers';
import { Layout } from './components/Layout';
import { UserList } from './components/UserList';
import { UserForm } from './components/UserForm';
import { Button } from './components/common/Button';
import { Modal } from './components/common/Modal';
import type { User } from './types/user';

function App() {
  const { users, isLoading, error, createUser, updateUser, deleteUser } = useUsers();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isSubmitLoading, setIsSubmitLoading] = useState(false);

  const handleCreateUser = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleDeleteUser = async (user: User) => {
    if (window.confirm(`Are you sure you want to delete ${user.firstName} ${user.lastName}?`)) {
      try {
        await deleteUser(user.id);
      } catch (err) {
        console.error('Failed to delete user:', err);
        alert('Failed to delete user');
      }
    }
  };

  const handleFormSubmit = async (data: Omit<User, 'id'>) => {
    setIsSubmitLoading(true);
    try {
      if (editingUser) {
        await updateUser(editingUser.id, data);
      } else {
        await createUser(data);
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error('Failed to submit form:', err);
      alert(editingUser ? 'Failed to update user' : 'Failed to create user');
    } finally {
      setIsSubmitLoading(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setEditingUser(null), 200); // Clear editing user after animation
  };

  return (
    <Layout>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50">Users</h2>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Manage your users efficiently.
          </p>
        </div>
        <Button onClick={handleCreateUser} size="lg" className="shadow-lg shadow-blue-500/20">
          <Plus className="mr-2 h-5 w-5" />
          Add User
        </Button>
      </div>

      {error && (
        <div className="mb-6 rounded-md bg-red-50 p-4 border border-red-200 text-red-700 dark:bg-red-900/20 dark:border-red-900 dark:text-red-400">
          <p className="font-medium">Error loading users</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      <UserList
        users={users}
        isLoading={isLoading}
        onEdit={handleEditUser}
        onDelete={handleDeleteUser}
      />

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingUser ? 'Edit User' : 'Add New User'}
      >
        <UserForm
          initialData={editingUser}
          onSubmit={handleFormSubmit}
          onCancel={closeModal}
          isLoading={isSubmitLoading}
        />
      </Modal>
    </Layout>
  );
}

export default App;

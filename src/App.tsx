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
      <div className="flex flex-col min-h-[80vh]">
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              <span className="text-[var(--color-primary)] dark:text-blue-400">
                Team Members
              </span>
            </h2>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Manage your team's access and details.
            </p>
          </div>
          <Button onClick={handleCreateUser} size="lg" className="shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all">
            <Plus className="mr-2 h-5 w-5" />
            Add Member
          </Button>
        </div>

        {error && (
          <div className="mb-6 rounded-xl bg-red-50 p-4 border border-red-200 text-red-700 dark:bg-red-900/10 dark:border-red-900/50 dark:text-red-400 animate-fade-in">
            <p className="font-semibold">Unable to load members</p>
            <p className="text-sm opacity-90">{error}</p>
          </div>
        )}

        <div className="flex-grow">
          <UserList
            users={users}
            isLoading={isLoading}
            onEdit={handleEditUser}
            onDelete={handleDeleteUser}
          />
        </div>

        <footer className="mt-12 py-6 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400">
          <p>User Management System &copy; {new Date().getFullYear()}</p>
        </footer>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingUser ? 'Edit Member' : 'Add New Member'}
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

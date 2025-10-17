'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SearchBar from '../components/Seachbar';

export default function UserListPage() {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [editData, setEditData] = useState({ name: '', email: '', address: '' });
  const [searchTerm, setSearchTerm] = useState('');

  const fetchUsers = async () => {
    const res = await fetch('/api/users');
    const data = await res.json();
    if (data.success) setUsers(data.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this patient?')) return;

    const res = await fetch('/api/users', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      alert('Patient deleted!');
      fetchUsers();
    } else {
      alert(data.error || 'Failed to delete patient');
    }
  };

  const handleEdit = (user, e) => {
    e.stopPropagation();
    setEditingUser(user._id);
    setEditData({ name: user.name, email: user.email, address: user.address });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    const res = await fetch('/api/users', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: editingUser, ...editData }),
    });

    const data = await res.json();

    if (res.ok && data.success) {
      alert('Patient updated successfully!');
      setEditingUser(null);
      fetchUsers();
    } else {
      alert(data.error || 'Failed to update patient');
    }
  };

  const handleCardClick = (userId) => {
    if (!editingUser) {
      router.push(`/pageDetails/${userId}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white py-6 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Patient Records</h1>
          <p className="text-gray-400">Manage and view patient information</p>
        </div>

        <div className="flex justify-center mb-6">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            placeholder="Search patients by name, email, or address..."
          />
        </div>

        {filteredUsers.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-gray-800 rounded-lg p-8 max-w-md mx-auto border border-gray-700">
              <p className="text-gray-400 text-lg">
                {searchTerm ? 'No patients found matching your search.' : 'No patients found.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredUsers.map((user) => (
              <div
                key={user._id}
                onClick={() => handleCardClick(user._id)}
                className="bg-gray-800 border border-gray-700 rounded-lg hover:border-gray-600 hover:bg-gray-750 hover:shadow-lg cursor-pointer transition-all duration-300 ease-in-out overflow-hidden transform hover:-translate-y-1 hover:scale-[1.02]"
              >
                {editingUser === user._id ? (
                  <div className="p-4" onClick={(e) => e.stopPropagation()}>
                    <h3 className="text-sm font-semibold text-white mb-3">Edit Patient</h3>
                    <div className="space-y-2">
                      <input
                        name="name"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        className="w-full bg-gray-700 border border-gray-600 p-2 rounded text-white text-sm focus:ring-1 focus:ring-blue-400"
                        placeholder="Full Name"
                      />
                      <input
                        name="email"
                        value={editData.email}
                        onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                        className="w-full bg-gray-700 border border-gray-600 p-2 rounded text-white text-sm focus:ring-1 focus:ring-blue-400"
                        placeholder="Email Address"
                      />
                      <input
                        name="address"
                        value={editData.address}
                        onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                        className="w-full bg-gray-700 border border-gray-600 p-2 rounded text-white text-sm focus:ring-1 focus:ring-blue-400"
                        placeholder="Address"
                      />
                      <div className="flex gap-2 pt-2">
                        <button
                          onClick={handleUpdate}
                          className="flex-1 bg-green-600 text-white py-1.5 rounded text-xs hover:bg-green-700 transition"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          className="flex-1 bg-gray-600 text-white py-1.5 rounded text-xs hover:bg-gray-500 transition"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingUser(null);
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <div className="bg-gray-700 w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-600 transition-colors duration-300">
                          <span className="text-sm font-semibold text-gray-300">
                            {user.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div className="ml-3">
                          <p className="text-gray-500 text-xs">#{user._id.slice(-6)}</p>
                        </div>
                      </div>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-white mb-3 truncate hover:text-gray-200 transition-colors duration-300">{user.name}</h3>
                    
                    <div className="space-y-2 mb-4 text-sm">
                      <div className="flex items-center text-gray-300 hover:text-gray-200 transition-colors duration-300">
                        <span className="w-4 mr-2 opacity-70">📧</span>
                        <span className="truncate">{user.email}</span>
                      </div>
                      <div className="flex items-center text-gray-300 hover:text-gray-200 transition-colors duration-300">
                        <span className="w-4 mr-2 opacity-70">🏠</span>
                        <span className="truncate">{user.address}</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-2 border-t border-gray-700">
                      <button
                        onClick={(e) => handleEdit(user, e)}
                        className="flex-1 bg-gray-700 text-gray-300 py-1.5 rounded text-xs hover:bg-gray-600 hover:text-white transition-all duration-300 flex items-center justify-center"
                      >
                        <span className="w-3 h-3 mr-1">✏️</span>
                        Edit
                      </button>
                      <button
                        onClick={(e) => handleDelete(user._id, e)}
                        className="flex-1 bg-gray-700 text-gray-300 py-1.5 rounded text-xs hover:bg-gray-600 hover:text-white transition-all duration-300 flex items-center justify-center"
                      >
                        <span className="w-3 h-3 mr-1">🗑️</span>
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
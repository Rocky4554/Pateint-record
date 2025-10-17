'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SearchBar from '../components/Seachbar';
import { set } from 'mongoose';

export default function UserListPage() {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [editData, setEditData] = useState({
    name: '',
    email: '',
    address: '',
    age: '',
    sex: '',
    disease: '',
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [loading,setLoading]=useState(true)

  const fetchUsers = async () => {
    const res = await fetch('/api/users');
    const data = await res.json();
    if (data.success) {setUsers(data.data);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(
    (user) =>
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
    setEditData({
      name: user.name,
      email: user.email,
      address: user.address,
      age: user.age,
      sex: user.sex,
      disease: user.disease,
    });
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

  
  if (loading)
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white text-lg animate-pulse">
        Loading patient details...
      </div>
    );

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
                {searchTerm
                  ? 'No patients found matching your search.'
                  : 'No patients found.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredUsers.map((user) => (
              <div
                key={user._id}
                className="bg-gray-800 border border-gray-700 rounded-lg hover:border-gray-600 hover:bg-gray-750 hover:shadow-lg transition-all duration-300 ease-in-out overflow-hidden transform hover:-translate-y-1 hover:scale-[1.02]"
              >
                {editingUser === user._id ? (
                  <div className="p-4" onClick={(e) => e.stopPropagation()}>
                    <h3 className="text-sm font-semibold text-white mb-3">
                      Edit Patient
                    </h3>
                    <div className="space-y-2">
                      <input
                        name="name"
                        value={editData.name}
                        onChange={(e) =>
                          setEditData({ ...editData, name: e.target.value })
                        }
                        className="w-full bg-gray-700 border border-gray-600 p-2 rounded text-white text-sm focus:ring-1 focus:ring-blue-400"
                        placeholder="Full Name"
                      />
                      <input
                        name="email"
                        value={editData.email}
                        onChange={(e) =>
                          setEditData({ ...editData, email: e.target.value })
                        }
                        className="w-full bg-gray-700 border border-gray-600 p-2 rounded text-white text-sm focus:ring-1 focus:ring-blue-400"
                        placeholder="Email Address"
                      />
                      <input
                        name="age"
                        value={editData.age}
                        onChange={(e) =>
                          setEditData({ ...editData, age: e.target.value })
                        }
                        className="w-full bg-gray-700 border border-gray-600 p-2 rounded text-white text-sm focus:ring-1 focus:ring-blue-400"
                        placeholder="Age"
                        type="number"
                      />
                      <input
                        name="sex"
                        value={editData.sex}
                        onChange={(e) =>
                          setEditData({ ...editData, sex: e.target.value })
                        }
                        className="w-full bg-gray-700 border border-gray-600 p-2 rounded text-white text-sm focus:ring-1 focus:ring-blue-400"
                        placeholder="Sex"
                      />
                      <input
                        name="disease"
                        value={editData.disease}
                        onChange={(e) =>
                          setEditData({ ...editData, disease: e.target.value })
                        }
                        className="w-full bg-gray-700 border border-gray-600 p-2 rounded text-white text-sm focus:ring-1 focus:ring-blue-400"
                        placeholder="Disease"
                      />
                      <input
                        name="address"
                        value={editData.address}
                        onChange={(e) =>
                          setEditData({ ...editData, address: e.target.value })
                        }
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
                    <h3 className="text-lg font-semibold text-white mb-3 truncate">
                      {user.name}
                    </h3>
                    <div className="text-gray-300 text-sm space-y-1 mb-4">
                      <p>
                        <strong>Name:</strong> {user.name}
                      </p>
                      <p>
                        <strong>Age:</strong> {user.age}
                      </p>
                      <p>
                        <strong>Sex:</strong> {user.sex}
                      </p>
                      <p>
                        <strong>Disease:</strong> {user.disease}
                      </p>
                      <p>
                        <strong>Address:</strong> {user.address}
                      </p>
                    </div>

                    <div className="flex gap-2 pt-2 border-t border-gray-700">
                      <button
                        onClick={() => handleCardClick(user._id)}
                        className="flex-1 bg-blue-600 text-white py-1.5 rounded text-xs hover:bg-blue-700 transition-all duration-300"
                      >
                        See User Details
                      </button>
                      <button
                        onClick={(e) => handleEdit(user, e)}
                        className="flex-1 bg-gray-700 text-gray-300 py-1.5 rounded text-xs hover:bg-gray-600 hover:text-white transition-all duration-300"
                      >
                        Edit
                      </button>
                      <button
                        onClick={(e) => handleDelete(user._id, e)}
                        className="flex-1 bg-red-600 text-white py-1.5 rounded text-xs hover:bg-red-700 transition-all duration-300"
                      >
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

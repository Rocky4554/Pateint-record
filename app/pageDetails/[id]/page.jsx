'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

export default function UserDetailPage() {
  const params = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (params.id) {
      fetchUser();
    }
  }, [params.id]);

  const fetchUser = async () => {
    try {
      console.log('🔍 FETCHING ID:', params.id); // DEBUG
      const url = `/api/users?id=${params.id}`;
      console.log('🔍 URL:', url); // DEBUG
      
      const res = await fetch(url);
      console.log('🔍 RESPONSE:', res.status, res.statusText); // DEBUG
      
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      
      const text = await res.text(); // DEBUG
      console.log('🔍 RAW RESPONSE:', text.substring(0, 100)); // DEBUG
      
      const data = JSON.parse(text);
      
      if (data.success) {
        setUser(data.data[0]);
      } else {
        setError(data.error);
      }
    } catch (error) {
      console.error('💥 FULL ERROR:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">Loading...</div>;
  if (error) return <div className="min-h-screen bg-gray-900 flex items-center justify-center text-red-400">Error: {error}</div>;
  if (!user) return <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">User not found</div>;

  return (
    <div className="min-h-screen bg-gray-900 text-white py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
          <h1 className="text-2xl font-bold">{user.name}</h1>
          <p>ID: #{user._id.slice(-6)}</p>
          <p>Email: {user.email}</p>
          <p>Address: {user.address}</p>
        </div>
      </div>
    </div>
  );
}
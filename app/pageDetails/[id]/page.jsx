'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (params.id) fetchUser();
  }, [params.id]);

  const fetchUser = async () => {
    try {
      const res = await fetch(`/api/users?id=${params.id}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);

      const data = await res.json();
      if (data.success) setUser(data.data[0]);
      else setError(data.error);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white text-lg animate-pulse">
        Loading patient details...
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-red-400 text-lg">
        Error: {error}
      </div>
    );

  if (!user)
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-gray-400 text-lg">
        No patient found.
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-900 text-white py-12 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-6 text-gray-400 hover:text-white transition flex items-center gap-2"
        >
          ← Back to Patient List
        </button>

        {/* Card */}
        <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-xl p-8 transition-all hover:shadow-2xl">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="bg-blue-600 text-white font-bold text-xl w-14 h-14 flex items-center justify-center rounded-full shadow-md">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">{user.name}</h1>
              <p className="text-gray-400 text-sm">Patient ID: #{user._id.slice(-6)}</p>
            </div>
          </div>

          {/* Info Section */}
          <div className="space-y-3 text-gray-300 text-sm">
            <p>
              <span className="font-semibold text-gray-200"> Email:</span> {user.email}
            </p>
            <p>
              <span className="font-semibold text-gray-200"> Address:</span> {user.address}
            </p>
            <p>
              <span className="font-semibold text-gray-200"> Age:</span>{' '}
              {user.age ? user.age : 'N/A'}
            </p>
            <p>
              <span className="font-semibold text-gray-200"> Sex:</span>{' '}
              {user.sex ? user.sex : 'N/A'}
            </p>
            <p>
              <span className="font-semibold text-gray-200"> Disease:</span>{' '}
              {user.disease ? user.disease : 'N/A'}
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700 my-6"></div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
         
          </div>
        </div>
      </div>
    </div>
  );
}

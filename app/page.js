import Navbar from './components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      {/* <Navbar /> */}

      <main className="container mx-auto px-4 py-20">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-blue-700 mb-4">
            Welcome to Jarurat Care
          </h1>
          <p className="text-2xl text-gray-700 mb-6">
            Patient Records Dashboard
          </p>
          <p className="text-lg text-gray-500 mb-8">
            Manage and view patient information efficiently.  
            Track patient details, search by name, and view full records easily.
          </p>
          <div className="mt-10">
            <a
              href="/userlist"
              className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
            >
              View Patients
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

import Navbar from './components/Navbar';

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-white text-center px-4 overflow-hidden">
     
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[420px] h-[420px] border-[20px] border-gray-200 rounded-full opacity-30 z-0" />

     
      <div className="relative z-10">
        <h1 className="text-6xl sm:text-7xl font-extrabold text-blue-700 tracking-tight mb-4">
          JARURAT CARE
        </h1>

        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-6">
          Jaisi Jarurat Vaisi Care
        </h2>

        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Providing support, guidance, hope and personalized care for 
          <span className="text-blue-700 font-semibold"> cancer patients </span> 
          and their families. We’re here to ensure you never face your journey alone.
        </p>

        <a
          href="/userlist"
          className="px-8 py-4 bg-blue-700 text-white font-semibold rounded-full shadow-lg hover:bg-blue-800 transition duration-300"
        >
          See All Patients
        </a>
      </div>
    </div>
  );
}


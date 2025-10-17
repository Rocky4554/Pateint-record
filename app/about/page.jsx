'use client';

import { useRouter } from 'next/navigation';

export default function AboutPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-900 text-white px-6 py-12">
      <div className="max-w-5xl mx-auto">
      
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-3 text-blue-400">
            About Jarurat Care Foundation
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Together, we’re building India’s largest support community for gallbladder and biliary tract cancer care.
          </p>
        </div>

      
        <section className="bg-gray-800 border border-gray-700 rounded-2xl p-8 mb-10 shadow-xl">
          <h2 className="text-2xl font-semibold mb-4 text-white">🎯 Our Mission</h2>
          <p className="text-gray-300 leading-relaxed">
            At <strong>Jarurat Care Foundation</strong>, our mission is to transform the cancer care experience in India.
            We’re creating a compassionate, tech-enabled ecosystem where patients and their families never have to
            walk the cancer journey alone.
          </p>
        </section>

       
        <section className="bg-gray-800 border border-gray-700 rounded-2xl p-8 mb-10 shadow-xl">
          <h2 className="text-2xl font-semibold mb-4 text-white">🌱 Our Vision</h2>
          <p className="text-gray-300 leading-relaxed">
            We aim to become India’s largest cancer care community — with a special focus on gallbladder and biliary
            tract cancers. Through education, mentorship, and collaboration, we strive to build a sustainable
            support network that empowers both patients and caregivers.
          </p>
        </section>

      
        <section className="bg-gray-800 border border-gray-700 rounded-2xl p-8 mb-10 shadow-xl">
          <h2 className="text-2xl font-semibold mb-6 text-white">💡 Our Key Initiatives</h2>

          <ul className="space-y-4 text-gray-300">
            <li className="flex items-start">
              <span className="text-blue-400 font-bold mr-3">1️⃣</span>
              <p>
                <strong>Preventive Awareness</strong> – Empowering communities through multilingual digital
                platforms and edtech initiatives that promote early detection and awareness.
              </p>
            </li>
            <li className="flex items-start">
              <span className="text-blue-400 font-bold mr-3">2️⃣</span>
              <p>
                <strong>Caregiver Mentorship</strong> – Supporting not just the patient, but the entire family.
                Our mentorship programs help caregivers navigate emotional, social, and medical challenges with
                confidence and empathy.
              </p>
            </li>
          </ul>
        </section>

       
        <section className="bg-gray-800 border border-gray-700 rounded-2xl p-8 mb-10 shadow-xl">
          <h2 className="text-2xl font-semibold mb-4 text-white">🤝 Partner With Us</h2>
          <p className="text-gray-300 mb-4">
            Join hands with us to make a difference. Together, we can redefine the way India approaches cancer care.
          </p>
          <p className="text-gray-300">
            📩 <strong>Email:</strong>{' '}
            <a
              href="mailto:partnership@jarurat.care"
              className="text-blue-400 hover:underline"
            >
              partnership@jarurat.care
            </a>
          </p>
          <p className="text-gray-300">
            🌐 <strong>Website:</strong>{' '}
            <a href="https://jarurat.care" target="_blank" className="text-blue-400 hover:underline">
              jarurat.care
            </a>
          </p>
          <p className="text-gray-300">
            📞 <strong>Phone:</strong> +91 9940263931
          </p>
        </section>

     
        <section className="bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-xl">
          <h2 className="text-2xl font-semibold mb-4 text-white">🎗 Donate to Support Our Mission</h2>

          <div className="text-gray-300 space-y-2">
            <p><strong>Account Name:</strong> Priyayush Jarurat Care Foundation</p>
            <p><strong>Account Number:</strong> 50200091726475</p>
            <p><strong>IFSC Code:</strong> HDFC0009493</p>
            <p><strong>GST:</strong> 05AAOCP2002N1ZE</p>
            <p><strong>Darpan ID:</strong> UA/2023/0370191</p>
            <p><strong>CSR:</strong> CSR00066411</p>
          </div>
        </section>

        
        <div className="text-center text-gray-500 mt-10 text-sm">
          <p>© {new Date().getFullYear()} Jarurat Care Foundation. All rights reserved.</p>
          <p>Mumbai, Maharashtra | Founded 2024</p>
        </div>
      </div>
    </div>
  );
}

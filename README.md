# 🏥 Jarurat Care – Patient Records Dashboard

A responsive patient management dashboard built with React and Next.js for the Jarurat Care internship assignment.

---

## 📋 Project Overview

This project is a Patient Records Dashboard that allows users to view, search, and manage patient information. It demonstrates skills in React, state management, API integration, and responsive design.

---

## ✨ Features

### 1. Landing Page
- Header with Jarurat Care branding
- Navigation bar with links: Home, Patients, About
- Clean and responsive hero section

### 2. Patients Page
- Fetches and displays patient data from API
- Responsive card/grid layout showing:
  - Patient Name
  - Email (Contact)
  - Address
  - Patient ID
- **Search Bar** to filter patients by name, email, or address
- **View Details** button on each card that navigates to a detailed patient page
- Edit and Delete functionality for each patient

### 3. Patient Details Page
- Comprehensive view of individual patient information
- Professional medical-themed interface
- Back navigation to return to patient list

### 4. State Management
- React Hooks (`useState`, `useEffect`) for managing:
  - Patient list
  - Search query
  - Edit mode state
  - Selected patient details

### 5. UI & Styling
- Fully responsive design (desktop, tablet, mobile)
- Styled with Tailwind CSS
- Smooth hover animations and transitions
- Professional hospital-inspired color scheme

### 6. Bonus Features ✅
- **Add New Patient** form (local state update)
- **Loading states** while fetching data
- **Error handling** for failed API requests
- **CRUD operations** (Create, Read, Update, Delete)

---

## 📸 Screenshots

### Landing Page
![Landing Page](./public/images/home.png)

### Patient Dashboard
![Patient Dashboard](./public/images/pateintlist.png)

### Patient Details
![Patient Details](./public/images/details.png)

### Mobile View
![Mobile View](./public/images/mobile.png)

### Add New Patient
![Patient Details](./public/images/Add.png)

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (React 18)
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **Icons**: Lucide React
- **Deployment**: Vercel

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/jarurat-care-dashboard.git
   cd jarurat-care-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   
   Visit [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
jarurat-care-dashboard/
├── app/
│   ├── api/users/          # API endpoints
│   ├── users/              # Patient pages
│   ├── page.jsx            # Landing page
│   └── layout.jsx          # Root layout
├── components/
│   └── SearchBar.jsx       # Reusable search component
├── public/images/          # Screenshots
└── README.md
```

---

## 🌐 Live Demo

**Deployed on Vercel**: [https://jarurat-care-dashboard.vercel.app](https://pateint-record.vercel.app)

---

## 🎯 Assignment Requirements Completion

✅ Landing Page with header and navigation  
✅ Patients Page with responsive card layout  
✅ Search functionality to filter patients  
✅ View Details button with navigation  
✅ React Hooks for state management  
✅ Responsive design (desktop + mobile)  
✅ Add New Patient form (Bonus)  
✅ Loading & error states (Bonus)  
✅ GitHub repository with README  
✅ Deployed on Vercel (Bonus)

---

## 👨‍💻 Developer

**Raunak Kumar**  
Internship Assignment for Jarurat Care  
Date: October 17, 2025

**Contact**:
- GitHub: [@your-username](https://github.com/Rocky4554/Pateint-record)
- Email: your.email@example.com

---

## 📝 Notes

- Patient data is fetched from a mock API endpoint
- All CRUD operations work with local state
- Fully functional search and filter system
- Responsive across all device sizes

---

Made with ❤️ for Jarurat Care Internship
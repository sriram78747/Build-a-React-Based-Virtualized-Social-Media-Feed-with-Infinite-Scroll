import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import CreatePostModal from './components/CreatePostModal';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Placeholder for Profile - improved
const Profile = () => (
  <div className="p-8 text-center text-gray-500">
    <h2 className="text-xl font-bold text-gray-800 mb-2">User Profile</h2>
    <p>This is a placeholder for the profile page.</p>
  </div>
);

function App() {
  return (
    <>
      <CreatePostModal />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile/:userId" element={<Profile />} />
        </Routes>
      </Layout>
      <ToastContainer position="bottom-right" theme="light" />
    </>
  );
}

export default App;

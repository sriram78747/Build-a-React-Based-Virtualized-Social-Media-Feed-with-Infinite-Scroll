import React from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, Home, User } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils'; // Although not strictly used yet, good practice

const Layout = ({ children }) => {
    const { openCreatePostModal, currentUser } = useStore();

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
                <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
                    <Link to="/" className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        SocialFeed
                    </Link>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={openCreatePostModal}
                            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-colors text-sm font-medium"
                        >
                            <PlusCircle size={18} />
                            Create Post
                        </button>

                        <Link to={`/profile/${currentUser.id}`} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <img
                                src={currentUser.avatarUrl}
                                alt="Profile"
                                className="w-8 h-8 rounded-full border border-gray-200"
                            />
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="max-w-4xl mx-auto pt-6 px-4 pb-10">
                {children}
            </main>
        </div>
    );
};

export default Layout;

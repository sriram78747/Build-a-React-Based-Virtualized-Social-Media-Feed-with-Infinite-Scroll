import React from 'react';
import { Link } from 'react-router-dom';
import LikeButton from './LikeButton';
import { ErrorBoundary } from 'react-error-boundary';

// Fallback component for Error Boundary
const PostErrorFallback = () => (
    <div className="p-4 mb-4 bg-red-50 border border-red-100 rounded-lg text-red-600 text-center text-sm">
        Failed to load post.
    </div>
);

const PostCardContent = ({ post, style }) => {
    // If react-window passes style, we need to apply it, but usually the Row wrapper handles absolute positioning.
    // However, for the variable size list, we might just be rendering inside the item container.
    // We'll treat this as the inner content.

    // Simulate error for specific ID as per requirement "simulating the mock API return an error for a specific ID"
    // To enable testing, we can check if post.id === 'special_error_id' (but mock API data controls this).
    // Or we can just throw if some data is missing.

    if (!post) return null;

    return (
        <div style={style} className="px-4 pb-4 w-full"> {/* Padding for gutter */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
                {/* Header */}
                <div className="p-3 flex items-center gap-3">
                    <Link to={`/profile/${post.userId}`} className="flex-shrink-0">
                        {/* Mock user data lookup or just use placeholder since post usually has userId but not full user object in flat list unless expanded.
                            For this demo, we can just use a generic avatar or fetch user. 
                            The API response has userId. We can assume we don't have user details embedded. 
                            I'll use a generic avatar request with userId as seed or similar. 
                            Requirements say "Mock API... endpoints for posts, users". 
                            Ideally we join, but for performance in simple mock, we often just display data.
                            Let's use a generic avatar. 
                        */}
                        <img
                            src={`https://i.pravatar.cc/150?u=${post.userId}`}
                            alt="User Avatar"
                            className="w-10 h-10 rounded-full border border-gray-100"
                        />
                    </Link>
                    <div className="flex flex-col">
                        <Link to={`/profile/${post.userId}`} className="font-semibold text-sm hover:underline">
                            User {post.userId}
                        </Link>
                        <span className="text-xs text-gray-500">2 hours ago</span>
                    </div>
                </div>

                {/* Image */}
                <div className="aspect-video bg-gray-100 relative">
                    <img
                        src={post.imageUrl}
                        alt={post.caption}
                        className="w-full h-full object-cover"
                        loading="lazy"
                    />
                </div>

                {/* Actions & Caption */}
                <div className="p-3">
                    <div className="flex items-center gap-4 mb-2">
                        <LikeButton post={post} />
                        {/* More buttons could go here */}
                    </div>
                    <p className="text-sm text-gray-800 leading-snug">
                        <span className="font-semibold mr-2">User {post.userId}</span>
                        {post.caption}
                    </p>
                </div>
            </div>
        </div>
    );
};

const PostCard = (props) => {
    return (
        <ErrorBoundary FallbackComponent={PostErrorFallback}>
            <PostCardContent {...props} />
        </ErrorBoundary>
    );
};

export default PostCard;

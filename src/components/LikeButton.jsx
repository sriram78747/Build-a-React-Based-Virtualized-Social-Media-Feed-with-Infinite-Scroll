import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { cn } from '../lib/utils';
import { toast } from 'react-toastify';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const LikeButton = ({ post }) => {
    const [liked, setLiked] = useState(post.isLiked);
    const [likes, setLikes] = useState(post.likes);
    const [isMutating, setIsMutating] = useState(false);

    const handleToggleLike = async () => {
        if (isMutating) return;

        const originalLiked = liked;
        const originalLikes = likes;
        const newLiked = !liked;
        const newLikes = newLiked ? likes + 1 : likes - 1;

        // Optimistic Update
        setLiked(newLiked);
        setLikes(newLikes);
        setIsMutating(true);

        try {
            await fetch(`${API_BASE_URL}/posts/${post.id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ isLiked: newLiked, likes: newLikes })
            });
        } catch (error) {
            // Revert on error
            setLiked(originalLiked);
            setLikes(originalLikes);
            toast.error("Failed to update like");
        } finally {
            setIsMutating(false);
        }
    };

    return (
        <button
            onClick={handleToggleLike}
            className={cn(
                "flex items-center gap-1.5 text-sm font-medium transition-colors p-2 rounded-full hover:bg-red-50",
                liked ? "text-red-500" : "text-gray-600 hover:text-red-500"
            )}
        >
            <Heart size={20} className={cn(liked && "fill-current")} />
            <span>{likes}</span>
        </button>
    );
};

export default LikeButton;

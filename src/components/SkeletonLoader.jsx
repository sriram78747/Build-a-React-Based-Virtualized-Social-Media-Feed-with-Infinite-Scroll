import React from 'react';

const SkeletonLoader = () => {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 mb-4 w-full h-[400px] animate-pulse flex flex-col gap-4">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full" />
                <div className="h-4 bg-gray-200 rounded w-32" />
            </div>
            <div className="flex-1 bg-gray-200 rounded-md w-full" />
            <div className="h-4 bg-gray-200 rounded w-3/4" />
            <div className="flex gap-4 mt-2">
                <div className="w-8 h-8 bg-gray-200 rounded-full" />
                <div className="w-8 h-8 bg-gray-200 rounded-full" />
            </div>
        </div>
    );
};

export default SkeletonLoader;

import React from 'react';
import Feed from '../components/Feed';

const Home = () => {
    return (
        <>
            <h1 className="text-2xl font-bold mb-4 px-4">Latest Posts</h1>
            <Feed />
        </>
    );
};

export default Home;

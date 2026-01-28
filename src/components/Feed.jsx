import React from 'react';
import { FixedSizeList as List } from 'react-window';
import { InfiniteLoader } from 'react-window-infinite-loader';
import { AutoSizer } from 'react-virtualized-auto-sizer';
import PostCard from './PostCard';
import SkeletonLoader from './SkeletonLoader';
import { usePosts } from '../hooks/usePosts';

const Feed = () => {
    const { posts, error, isLoadingMore, isReachingEnd, size, setSize } = usePosts();

    // If initial load fails
    if (error && posts.length === 0) return <div className="text-center text-red-500 py-10">Failed to load feed. Check API connection.</div>;

    const itemCount = isReachingEnd ? posts.length : posts.length + 1;
    const isItemLoaded = index => !isLoadingMore || index < posts.length;

    const loadMoreItems = map => {
        if (isLoadingMore || isReachingEnd) return;
        return setSize(size + 1);
    };

    const Item = ({ index, style }) => {
        // If loading the last item (and it's not the end), show skeleton
        if (!isItemLoaded(index)) {
            return (
                <div style={style} className="px-4 pb-4">
                    <SkeletonLoader />
                </div>
            );
        }

        const post = posts[index];
        return <PostCard index={index} post={post} style={style} />;
    };

    return (
        <div className="h-[calc(100vh-6rem)] w-full">
            <AutoSizer>
                {({ height, width }) => (
                    <InfiniteLoader
                        isItemLoaded={isItemLoaded}
                        itemCount={itemCount}
                        loadMoreItems={loadMoreItems}
                        threshold={2} // Load 2 items in advance
                    >
                        {({ onItemsRendered, ref }) => (
                            <List
                                className="scrollbar-hide"
                                height={height}
                                itemCount={itemCount}
                                itemSize={550} // Fixed height for simplicity, adjust based on design
                                onItemsRendered={onItemsRendered}
                                ref={ref}
                                width={width}
                            >
                                {Item}
                            </List>
                        )}
                    </InfiniteLoader>
                )}
            </AutoSizer>
        </div>
    );
};

export default Feed;

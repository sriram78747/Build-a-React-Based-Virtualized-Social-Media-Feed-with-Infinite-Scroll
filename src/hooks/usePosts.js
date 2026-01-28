import useSWRInfinite from 'swr/infinite';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

const fetcher = url => fetch(url).then(res => {
    if (!res.ok) throw new Error('Failed to fetch posts');
    return res.json();
});

export const usePosts = (pageSize = 10) => {
    const getKey = (pageIndex, previousPageData) => {
        if (previousPageData && !previousPageData.length) return null; // reached the end
        return `${API_BASE_URL}/posts?_page=${pageIndex + 1}&_limit=${pageSize}&_sort=id&_order=desc`; // sorting by id desc to show newest? or just default.
    };

    const { data, size, setSize, isLoading, error, mutate } = useSWRInfinite(getKey, fetcher);

    const posts = data ? [].concat(...data) : [];
    const isLoadingInitialData = !data && !error;
    const isLoadingMore =
        isLoadingInitialData ||
        (size > 0 && data && typeof data[size - 1] === "undefined");

    const isEmpty = data?.[0]?.length === 0;
    const isReachingEnd =
        isEmpty || (data && data[data.length - 1]?.length < pageSize);

    return { posts, error, isLoadingMore, isReachingEnd, size, setSize, mutate };
};

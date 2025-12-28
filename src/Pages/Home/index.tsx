import { useMemo } from 'react';
import { useGetPostsQuery } from '../../Api/newsApi';
import { useGetUsersQuery } from '../../Api/userApi';
import { NewsCard, Carousel, Advertisement } from '../../Components';
import type { PostWithAuthor } from '../../Types/post';
import { useTranslate } from '../../i18n/useTranslate';

export const Home = () => {
  const t = useTranslate();
  const { data: posts, isLoading: postsLoading } = useGetPostsQuery();
  const { data: users, isLoading: usersLoading } = useGetUsersQuery();

  const postsWithAuthors = useMemo<PostWithAuthor[]>(() => {
    if (!posts || !users) return [];
    return posts.map(post => ({
      ...post,
      author: users.find(user => user.id === post.userId),
    }));
  }, [posts, users]);

  if (postsLoading || usersLoading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="h-96 skeleton rounded-2xl mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
              <div className="h-48 skeleton" />
              <div className="p-6 space-y-3">
                <div className="h-6 skeleton w-3/4" />
                <div className="h-4 skeleton w-full" />
                <div className="h-4 skeleton w-5/6" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Carousel posts={postsWithAuthors} />
      
      {/* <h1 className="text_ad-xl font-bold text-red-600 dark:text-white mb-6">
        {t('latestNews')}
      </h1> */}

      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        {t('latestNews')}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {postsWithAuthors.slice(0, 6).map((post) => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>

      <Advertisement />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {postsWithAuthors.slice(6, 18).map((post) => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>
      {/* <Advertisement /> */}
    </div>
  );
};

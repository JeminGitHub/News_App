import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { useGetPostByIdQuery } from '../../Api/newsApi';
import { useGetUserByIdQuery } from '../../Api/userApi';
import { useTranslate } from '../../i18n/useTranslate';

export const Article = () => {
  const { id } = useParams<{ id: string }>();
  const t = useTranslate();
  const [imageError, setImageError] = useState(false);
  
  const { data: post, isLoading: postLoading } = useGetPostByIdQuery(Number(id));
  const { data: author, isLoading: authorLoading } = useGetUserByIdQuery(
    Number(post?.userId),
    { skip: !post }
  );

  const fallbackImage = post 
    ? `https://ui-avatars.com/api/?name=${encodeURIComponent(post.title)}&size=800&background=random`
    : '';
  const articleImage = imageError ? fallbackImage : `https://picsum.photos/seed/${id}/1200/600`;

  if (postLoading || authorLoading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-4xl">
        <div className="h-96 skeleton rounded-2xl mb-8" />
        <div className="space-y-4">
          <div className="h-12 skeleton w-3/4" />
          <div className="h-6 skeleton w-1/2" />
          <div className="h-4 skeleton w-full" />
          <div className="h-4 skeleton w-full" />
          <div className="h-4 skeleton w-5/6" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          {t('error')}
        </h1>
        <Link to="/" className="text-primary-600 hover:text-primary-700">
          {t('backToHome')}
        </Link>
      </div>
    );
  }

  return (
    <article className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-4xl">
      <Link
        to="/"
        className="inline-flex items-center text-primary-600 dark:text-primary-500 hover:text-primary-700 dark:hover:text-primary-400 mb-6"
      >
        <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        {t('backToHome')}
      </Link>

      <div className="rounded-2xl overflow-hidden mb-8">
        <img
          src={articleImage}
          alt={post.title}
          onError={() => setImageError(true)}
          className="w-full h-96 object-cover"
        />
      </div>

      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
        {post.title}
      </h1>

      {author && (
        <div className="flex items-center space-x-4 mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(author.name)}&size=80&background=3b82f6&color=fff`}
            alt={author.name}
            className="w-16 h-16 rounded-full"
          />
          <div>
            <p className="font-semibold text-gray-900 dark:text-white text-lg">
              {author.name}
            </p>
            <p className="text-gray-600 dark:text-gray-400">@{author.username}</p>
          </div>
        </div>
      )}

      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-6">
          {post.body}
        </p>
        <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
        </p>
        <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </div>

      {author && (
        <div className="mt-12 p-6 bg-gray-100 dark:bg-gray-800 rounded-xl">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            {t('author')} Information
          </h3>
          <div className="space-y-2 text-gray-700 dark:text-gray-300">
            <p><strong>{t('email')}:</strong> {author.email}</p>
            <p><strong>{t('phone')}:</strong> {author.phone}</p>
            <p><strong>{t('website')}:</strong> {author.website}</p>
            <p><strong>{t('company')}:</strong> {author.company.name}</p>
            <p><strong>{t('address')}:</strong> {author.address.city}, {author.address.street}</p>
          </div>
        </div>
      )}
    </article>
  );
};

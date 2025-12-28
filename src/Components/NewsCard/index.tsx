import { Link } from 'react-router-dom';
import { useState } from 'react';
import type { PostWithAuthor } from '../../Types/post';
import { useTranslate } from '../../i18n/useTranslate';

interface NewsCardProps {
  post: PostWithAuthor;
}

export const NewsCard = ({ post }: NewsCardProps) => {
  const t = useTranslate();
  const [imageError, setImageError] = useState(false);
  
  const fallbackImage = `https://ui-avatars.com/api/?name=${encodeURIComponent(post.title)}&size=400&background=random`;
  const newsImage = imageError ? fallbackImage : `https://picsum.photos/seed/${post.id}/400/300`;

  return (
    <article className="group bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <Link to={`/article/${post.id}`}>
        <div className="relative h-48 overflow-hidden">
          <img
            src={newsImage}
            alt={post.title}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </Link>
      
      <div className="p-6">
        <Link to={`/article/${post.id}`}>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-500 transition-colors">
            {post.title}
          </h3>
        </Link>
        
        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
          {post.body}
        </p>
        
        {post.author && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-500">
              {t('by')} <span className="font-medium text-gray-700 dark:text-gray-300">{post.author.name}</span>
            </span>
            <Link
              to={`/article/${post.id}`}
              className="text-primary-600 dark:text-primary-500 hover:text-primary-700 dark:hover:text-primary-400 font-medium flex items-center"
            >
              {t('readMore')}
              <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </article>
  );
};

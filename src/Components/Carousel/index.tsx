import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { PostWithAuthor } from '../../Types/post';

interface CarouselProps {
  posts: PostWithAuthor[];
}

export const Carousel = ({ posts }: CarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const featuredPosts = posts.slice(0, 5);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredPosts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [featuredPosts.length]);

  if (featuredPosts.length === 0) return null;

  const currentPost = featuredPosts[currentIndex];

  return (
    <div className="relative h-96 rounded-2xl overflow-hidden mb-8">
      <img
        src={`https://picsum.photos/seed/${currentPost.id}/1200/600`}
        alt={currentPost.title}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      
      <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 max-w-3xl">
          {currentPost.title}
        </h2>
        <p className="text-lg mb-4 max-w-2xl line-clamp-2">
          {currentPost.body}
        </p>
        <Link
          to={`/article/${currentPost.id}`}
          className="inline-flex items-center px-6 py-3 bg-primary-600 hover:bg-primary-700 rounded-lg font-medium transition-colors"
        >
          Read Full Story
          <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>

      <div className="absolute bottom-4 right-4 flex space-x-2">
        {featuredPosts.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentIndex ? 'bg-white w-8' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

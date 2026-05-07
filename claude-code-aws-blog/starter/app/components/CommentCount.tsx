'use client';

import { useState, useEffect } from 'react';

interface CommentCountProps {
  postId: string;
}

export default function CommentCount({ postId }: CommentCountProps) {
  const [count, setCount] = useState<number>(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadCount = () => {
      try {
        const stored = localStorage.getItem(`blog-comments-${postId}`);
        if (stored) {
          const comments = JSON.parse(stored);
          setCount(comments.length);
        }
      } catch (err) {
        console.error('Failed to load comment count:', err);
      }
      setIsLoaded(true);
    };

    loadCount();

    // Listen for storage changes (when comments are added in another tab)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === `blog-comments-${postId}`) {
        loadCount();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [postId]);

  if (!isLoaded || count === 0) {
    return null;
  }

  return (
    <>
      <span className="post-card-divider">•</span>
      <span className="comment-count">
        <svg
          className="comment-icon"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
          />
        </svg>
        {count} {count === 1 ? 'comment' : 'comments'}
      </span>

      <style jsx>{`
        .comment-count {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--aws-dark-gray);
          font-size: 0.8125rem;
        }

        .comment-icon {
          width: 1rem;
          height: 1rem;
          stroke-width: 2;
        }
      `}</style>
    </>
  );
}

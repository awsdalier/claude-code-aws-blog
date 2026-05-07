'use client';

import { useState, useEffect } from 'react';

export interface Comment {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: number;
}

interface CommentsProps {
  postId: string;
}

export default function Comments({ postId }: CommentsProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const storageKey = `blog-comments-${postId}`;

  // Load comments from localStorage
  useEffect(() => {
    const loadComments = () => {
      try {
        const stored = localStorage.getItem(storageKey);
        if (stored) {
          const parsed = JSON.parse(stored);
          setComments(parsed);
        }
      } catch (err) {
        console.error('Failed to load comments:', err);
      }
    };

    loadComments();
  }, [storageKey]);

  // Save comments to localStorage
  const saveComments = (newComments: Comment[]) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(newComments));
      setComments(newComments);
    } catch (err) {
      console.error('Failed to save comments:', err);
      setError('Failed to save comment. Please try again.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('All fields are required');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (message.trim().length < 10) {
      setError('Comment must be at least 10 characters');
      return;
    }

    setIsSubmitting(true);

    // Create new comment
    const newComment: Comment = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      timestamp: Date.now(),
    };

    // Add to comments list
    const updatedComments = [newComment, ...comments];
    saveComments(updatedComments);

    // Reset form
    setName('');
    setEmail('');
    setMessage('');
    setIsSubmitting(false);
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;

    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="comments-section">
      <h2 className="comments-title">
        Comments {comments.length > 0 && `(${comments.length})`}
      </h2>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="comment-form">
        <h3 className="form-title">Leave a Comment</h3>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Name *</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              disabled={isSubmitting}
              maxLength={50}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              disabled={isSubmitting}
              maxLength={100}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="message">Comment *</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your thoughts..."
            rows={4}
            disabled={isSubmitting}
            maxLength={1000}
          />
          <div className="char-count">
            {message.length}/1000 characters
          </div>
        </div>

        <button
          type="submit"
          className="submit-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Posting...' : 'Post Comment'}
        </button>
      </form>

      {/* Comments List */}
      {comments.length > 0 ? (
        <div className="comments-list">
          {comments.map((comment) => (
            <div key={comment.id} className="comment-item">
              <div className="comment-header">
                <div className="comment-avatar">
                  {comment.name.charAt(0).toUpperCase()}
                </div>
                <div className="comment-meta">
                  <div className="comment-author">{comment.name}</div>
                  <div className="comment-date">{formatDate(comment.timestamp)}</div>
                </div>
              </div>
              <div className="comment-body">
                {comment.message}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-comments">
          <p>No comments yet. Be the first to share your thoughts!</p>
        </div>
      )}

      <style jsx>{`
        .comments-section {
          margin-top: 4rem;
          padding-top: 3rem;
          border-top: 2px solid var(--aws-light-gray);
        }

        .comments-title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--aws-dark);
          margin-bottom: 2rem;
        }

        /* Comment Form */
        .comment-form {
          background: white;
          border: 2px solid var(--aws-light-gray);
          border-radius: 0.75rem;
          padding: 2rem;
          margin-bottom: 3rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        }

        .form-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--aws-dark);
          margin-bottom: 1.5rem;
        }

        .error-message {
          background-color: #fee;
          border: 1px solid #fcc;
          color: #c33;
          padding: 0.75rem 1rem;
          border-radius: 0.375rem;
          margin-bottom: 1rem;
          font-size: 0.875rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .form-group {
          margin-bottom: 1rem;
        }

        .form-group label {
          display: block;
          font-weight: 600;
          color: var(--aws-dark);
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 2px solid var(--aws-light-gray);
          border-radius: 0.375rem;
          font-size: 1rem;
          color: var(--aws-dark);
          transition: all 0.2s ease;
          font-family: inherit;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--aws-orange);
          box-shadow: 0 0 0 3px rgba(255, 153, 0, 0.1);
        }

        .form-group input:disabled,
        .form-group textarea:disabled {
          background-color: var(--aws-light-gray);
          cursor: not-allowed;
        }

        .form-group textarea {
          resize: vertical;
          min-height: 100px;
        }

        .char-count {
          font-size: 0.75rem;
          color: var(--aws-dark-gray);
          text-align: right;
          margin-top: 0.25rem;
        }

        .submit-button {
          background: linear-gradient(135deg, #FF9900 0%, #FFB84D 100%);
          color: white;
          font-weight: 600;
          padding: 0.875rem 2rem;
          border: none;
          border-radius: 0.5rem;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(255, 153, 0, 0.2);
        }

        .submit-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(255, 153, 0, 0.3);
        }

        .submit-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        /* Comments List */
        .comments-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .comment-item {
          background: white;
          border: 2px solid var(--aws-light-gray);
          border-radius: 0.75rem;
          padding: 1.5rem;
          transition: all 0.2s ease;
        }

        .comment-item:hover {
          border-color: var(--aws-orange);
          box-shadow: 0 4px 12px rgba(255, 153, 0, 0.1);
        }

        .comment-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .comment-avatar {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, #FF9900 0%, #FFB84D 100%);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.25rem;
          flex-shrink: 0;
        }

        .comment-meta {
          flex: 1;
        }

        .comment-author {
          font-weight: 600;
          color: var(--aws-dark);
          font-size: 1rem;
        }

        .comment-date {
          font-size: 0.875rem;
          color: var(--aws-dark-gray);
        }

        .comment-body {
          color: var(--aws-dark);
          line-height: 1.6;
          white-space: pre-wrap;
          word-wrap: break-word;
        }

        .no-comments {
          text-align: center;
          padding: 3rem 2rem;
          background: var(--aws-light-gray);
          border-radius: 0.75rem;
          color: var(--aws-dark-gray);
        }

        .no-comments p {
          margin: 0;
          font-size: 1rem;
        }

        /* Responsive Design */
        @media (max-width: 767px) {
          .comments-section {
            margin-top: 2rem;
            padding-top: 2rem;
          }

          .comments-title {
            font-size: 1.5rem;
          }

          .comment-form {
            padding: 1.5rem;
          }

          .form-row {
            grid-template-columns: 1fr;
          }

          .comment-item {
            padding: 1rem;
          }

          .comment-avatar {
            width: 40px;
            height: 40px;
            font-size: 1rem;
          }

          .submit-button {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}

// Helper function to get comment count (for use in PostCard)
export function getCommentCount(postId: string): number {
  if (typeof window === 'undefined') return 0;

  try {
    const stored = localStorage.getItem(`blog-comments-${postId}`);
    if (stored) {
      const comments = JSON.parse(stored);
      return comments.length;
    }
  } catch (err) {
    console.error('Failed to get comment count:', err);
  }

  return 0;
}

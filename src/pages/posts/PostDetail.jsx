import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './post-detail.css';

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentsLoading, setCommentsLoading] = useState(false);
  const [showComments, setShowComments] = useState(false);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then(response => response.json())
      .then(data => {
        setPost(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching post:', error);
        setLoading(false);
      });
  }, [id]);

  const handleShowComments = async () => {
    if (!showComments) {
      setCommentsLoading(true);
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`);
        const data = await response.json();
        setComments(data);
      } catch (error) {
        console.error('Error fetching comments:', error);
      } finally {
        setCommentsLoading(false);
        setShowComments(true);
      }
    } else {
      setShowComments(false);
    }
  };

  if (loading) {
    return (
      <div className="post-detail-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="post-detail-container">
        <div className="error">Post not found</div>
      </div>
    );
  }

  return (
    <div className="post-detail-container">
      <Link to="/posts" className="back-link">Back to Posts</Link>
      
      <article className="post-content">
        <h1>{post.title}</h1>
        <p>{post.body}</p>
      </article>

      <button 
        className="comments-btn" 
        onClick={handleShowComments}
        disabled={commentsLoading}
      >
        {showComments ? 'Hide Comments' : 'Show Comments'}
      </button>

      {showComments && (
        <div className="comments-section">
          {commentsLoading ? (
            <div className="loading">Loading comments...</div>
          ) : (
            comments.map(comment => (
              <div key={comment.id} className="comment-card">
                <h4>{comment.name}</h4>
                <p>{comment.body}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default PostDetail;
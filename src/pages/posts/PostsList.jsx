import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './posts.css';

function PostsList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching posts:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="posts-container">
        <h1>Posts</h1>
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="posts-container">
      <h1>Posts</h1>
      <div className="posts-grid">
        {posts.map(post => (
          <Link key={post.id} to={`/posts/${post.id}`} className="post-card">
            <h3>{post.title}</h3>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default PostsList;
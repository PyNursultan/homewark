import { useEffect, useState } from 'react';
import PostCard from '../PostCard/PostCard';
import './Posts.css';

function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
      })
      .catch(() => {
        setPosts([]);
      });
  }, []);

  return (
    <section className="posts">
      <h2 className="posts__title">Posts</h2>
      <div className="posts__list">
        {posts.slice(0, 4).map((post) => (
          <PostCard key={post.id} title={post.title} body={post.body} />
        ))}
      </div>
    </section>
  );
}

export default Posts;

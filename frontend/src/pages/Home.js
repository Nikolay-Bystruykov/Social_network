import React, { useEffect, useState } from 'react';
import axios from 'axios';
import PostForm from '../components/PostForm';
import Post from '../components/Post';

export default function Home() {
  const [posts, setPosts] = useState([]);

  const fetchFeed = async () => {
    try {
      const res = await axios.get('http://localhost:3000/posts/feed', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setPosts(res.data);
    } catch (error) {
      console.error('Ошибка загрузки ленты:', error.response?.data);
    }
  };

  const fetchPosts = async () => {
    const res = await axios.get('http://localhost:3000/posts');
    setPosts(res.data);
  };

  useEffect(() => {
    fetchFeed();
  }, []);

  return (
    <div className="home">
      <h1>Моя соцсеть</h1>

      <PostForm onPostCreated={fetchPosts} />

      {}
      <div className="feed-container">
        <h2>Лента новостей</h2>
        {posts.length === 0 ? (
          <p>Нет постов</p>
        ) : (
          posts.map((post, i) => <Post 
          key={i} 
          post={post}
          onLike={fetchPosts}
          onComment={fetchPosts} 
          />)
        )}
      </div>
    </div>
  );
}
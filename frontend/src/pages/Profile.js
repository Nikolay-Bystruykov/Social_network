import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Post from '../components/Post';

export default function Profile() {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    const currentUsername = localStorage.getItem('username')?.trim().toLowerCase();
    if (!currentUsername) return;

    const fetchProfile = async () => {
      try {
        const userRes = await axios.get(`http://localhost:3000/users/${username}`);
        const userData = userRes.data;
        setUser(userData);

        const postsRes = await axios.get(`http://localhost:3000/posts/user/${username}`);
        setPosts(postsRes.data);

        const normalizedFollowers = userData.followers?.map(f => f.trim().toLowerCase()) || [];
        setIsFollowing(normalizedFollowers.includes(currentUsername));
      } catch (error) {
        console.error('Ошибка загрузки профиля:', error);
      }
    };

    fetchProfile();
  }, [username]);

  const handleFollow = async () => {
    const currentUsername = localStorage.getItem('username')?.trim().toLowerCase();
    if (!currentUsername) return;

    try {
      await axios.post(`http://localhost:3000/users/follow/${username}`, {
        followerUsername: currentUsername,
      });

      setIsFollowing(true);

      const userRes = await axios.get(`http://localhost:3000/users/${username}`);
      setUser(userRes.data);
    } catch (error) {
      alert(error.response?.data?.message || 'Ошибка при подписке');
    }
  };

  const handleUnfollow = async () => {
    const currentUsername = localStorage.getItem('username')?.trim().toLowerCase();
    if (!currentUsername) return;

    try {
      await axios.post(`http://localhost:3000/users/unfollow/${username}`, {
        followerUsername: currentUsername,
      });

      setIsFollowing(false);

      const userRes = await axios.get(`http://localhost:3000/users/${username}`);
      setUser(userRes.data);
    } catch (error) {
      alert(error.response?.data?.message || 'Ошибка при отписке');
    }
  };

  if (!user) return <div>Загрузка...</div>;

  return (
    <div className="profile-page">
      <h1>👤 {user.username}</h1>
      <p><strong>Подписчики:</strong> {user.followers?.length || 0}</p>
      <p><strong>Подписан:</strong> {user.following?.length || 0}</p>

      {(() => {
        const currentUsername = localStorage.getItem('username')?.trim().toLowerCase();
        return currentUsername && currentUsername !== username ? (
          <button onClick={isFollowing ? handleUnfollow : handleFollow}>
            {isFollowing ? 'Отписаться' : 'Подписаться'}
          </button>
        ) : null;
      })()}

      <h3>Посты пользователя</h3>
      {posts.length === 0 ? (
        <p>Нет постов</p>
      ) : (
        posts.map(post => <Post key={post._id} post={post} />)
      )}
    </div>
  );
}
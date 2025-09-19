import React, { useState, useRef, useEffect, onLike } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Post({ post: initialPost }) {
  const [post, setPost] = useState(initialPost);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [comment, setComment] = useState('');

  const currentUsername = localStorage.getItem('username') || 'Аноним';
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = muted;
    }
  }, [muted]);

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }

    setIsPlaying(!isPlaying);
  };

  const handleLike = async () => {
    try {
      const res = await axios.put(
        `http://localhost:3000/posts/${post._id}/like`,
        {},
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      setPost(res.data);
    } catch (error) {
      console.error('Ошибка:', error);
    }
  };

  const handleComment = async () => {
    try {
      const res = await axios.post(`http://localhost:3000/posts/${post._id}/comment`, {
        comment: `${currentUsername}: ${comment}`,
      });
      setPost(res.data);
      setComment('');
    } catch (error) {
      alert('Ошибка при отправке комментария');
    }
  };

  return (
    <div className="post-card">
      <div className="post-author">
        <Link to={`/profile/${post.username}`} className="username-link">
          👤 {post.username}
        </Link>
      </div>

      <p>{post.description}</p>

      {post.video && (
        <div className="video-container">
          <video
            ref={videoRef}
            src={post.video}
            onClick={(e) => {
              e.stopPropagation();
              setMuted(!muted);
            }}
            className="post-video"
            autoPlay
            loop
            playsInline
          />
          <button className="play-button" onClick={handlePlayPause}>
            {isPlaying ? 'Pause' : 'Play'}
          </button>
        </div>
      )}

      <div className="post-actions">
        <button onClick={handleLike}>👍 Лайк ({post.likes})</button>

        <div className="comment-section">
          <input
            type="text"
            placeholder="Написать комментарий..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="comment-input"
          />
          <button onClick={handleComment} className="comment-button">
            Отправить
          </button>
        </div>
      </div>

      {post.comments && post.comments.length > 0 && (
        <div className="comments-list">
          <h4>Комментарии:</h4>
          {post.comments.map((c, i) => (
            <p key={i} className="comment-item">
              <strong>{c.split(':')[0]}:</strong> {c.split(':').slice(1).join(':')}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
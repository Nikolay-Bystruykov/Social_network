import React, { useState } from 'react';
import axios from 'axios';

export default function PostForm({ onPostCreated }) {
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [video, setVideo] = useState('');

  const username = localStorage.getItem('username');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newPost = await axios.post('http://localhost:3000/posts', {
        description,
        image,
        video,
        username, 
      });
      onPostCreated(newPost.data);
      setDescription('');
      setImage('');
      setVideo('');
    } catch (error) {
      alert('Ошибка при создании поста');
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleVideoChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      setVideo(e.target.result);
    };
    reader.readAsDataURL(file);
  }
};

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Что у вас нового?"
        className="post-textarea"
        required
      />

      <div className="upload-preview">
        {image && (
          <img src={image} alt="Предпросмотр" className="preview-image" />
        )}
        {video && (
          <video src={video} className="preview-video" controls />
        )}
      </div>

      <label className="upload-label">
        📷 Добавить фото
        <input type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
      </label>

      <label className="upload-label">
        ▶️ Добавить видео
        <input type="file" accept="video/*" onChange={handleVideoChange} style={{ display: 'none' }} />
      </label>

      <button type="submit" className="submit-button">
        Опубликовать
      </button>
    </form>
  );
}
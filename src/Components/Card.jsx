import React from 'react'
import './/Card.css'


function Card({ post, onDelete }) {
  return (
    <div className="card">
      <span className="delete" onClick={() => onDelete(post.id)}>❌</span>
      <h3>{post.title}</h3>
      <p>{post.body}</p>
  <img src="https://picsum.photos/seed/$(post.id)/300/150" alt="card" />

    </div>
  );
}

export default Card;
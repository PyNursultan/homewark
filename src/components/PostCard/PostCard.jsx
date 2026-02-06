import './PostCard.css';

function PostCard(props) {
  return (
    <article className="post-card">
      <h3 className="post-card__title">{props.title}</h3>
      <p className="post-card__body">{props.body}</p>
    </article>
  );
}

export default PostCard;

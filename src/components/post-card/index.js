import { Link } from "gatsby";
import React from "react";
import "./style.scss";
import dayjs from "dayjs";

function PostCard({ post }) {
  const { id, slug, title, excerpt, date, categories } = post;

  console.log(post);

  return (
    <div className="post-card-wrapper">
      <Link className="post-card" key={id} to={slug}>
        <div className="title">{title}</div>
        <p
          className="description"
          dangerouslySetInnerHTML={{ __html: excerpt }}
        />
        <div className="info">
          <div className="date">{dayjs(date).format("YYYY.MM.DD")}</div>
          <div className="categories">
            {categories.map((category) => (
              <div className="category" key={category}>
                {category}
              </div>
            ))}
          </div>
        </div>
      </Link>
    </div>
  );
}

export default PostCard;

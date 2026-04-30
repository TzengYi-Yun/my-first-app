export default function Card({ name, title, description, email, github, image }) {
    return (
      <div className="card">
        <div className="card-inner">
  
          {/* 正面 */}
          <div className="card-front">
            <img src={image} className="avatar" />
            <h2>{name}</h2>
            <p>{title}</p>
          </div>
  
          {/* 背面 */}
          <div className="card-back">
            <p>{description}</p>
            <p>{email}</p>
            <a href={github} target="_blank">GitHub</a>
          </div>
  
        </div>
      </div>
    );
  }
  
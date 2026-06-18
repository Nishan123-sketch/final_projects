// Reusable card component used on multiple pages.
function FeatureCard({ title, description, icon, image }) {
  return (
    <div className="card feature-card">
      {image ? (
        <img src={image} alt={title} className="feature-image" />
      ) : (
        <div className="icon">{icon}</div>
      )}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}
export default FeatureCard;

import React, { useState } from "react";

export default function ProfileCard({ name, bio, image }) {
  const [showBio, setShowBio] = useState(true);

  return (
    <div className="profile-card">
      <img src={image} alt={`${name} profile`} className="profile-img" />
      <h2>{name}</h2>

      <button onClick={() => setShowBio(!showBio)}>
        {showBio ? "Hide Bio" : "Show Bio"}
      </button>

      {showBio && <p>{bio}</p>}
    </div>
  );
}

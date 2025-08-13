import React from "react";
import ProfileCard from "./components/ProfileCard";
import profileIcon from "./assets/profileIcon.png";

export default function App() {
  return (
    <div className="app">
      <h1>Profile Card</h1>
      <ProfileCard
        name="Raghu"
        bio="React Developer with 2 years of experience."
        image={profileIcon}
      />
    </div>
  );
}

import React from "react";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

const App: React.FC = () => {
  return (
    <div className="app">
      <h1>Team Profiles</h1>
      <div className="card-container">
        <ProfileCard
          name="Aminu Kabiru"
          image="src\assets\aminu.png"
          description="Frontend developer passionate about UI/UX design."
        />
        <ProfileCard
          name="Jeniffer Smith"
          image="src\assets\jeniffer.png"
          description="Backend developer who loves working with databases and APIs."
        />
        <ProfileCard
          name="Kamal Habib"
          image="src\assets\kamal.png"
          description="Fullstack engineer interested in cloud technologies and AI."
        />
      </div>
    </div>
  );
};



export default App;

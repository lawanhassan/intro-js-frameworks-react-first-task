import React from "react";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

const App: React.FC = () => {
  return (
    <div className="app">
      <h1>Team Profiles</h1>
      <div className="card-container">
        <ProfileCard
          name="Alice Johnson"
          image="https://via.placeholder.com/150"
          description="Frontend developer passionate about UI/UX design."
        />
        <ProfileCard
          name="Michael Smith"
          image="https://via.placeholder.com/150"
          description="Backend developer who loves working with databases and APIs."
        />
        <ProfileCard
          name="Sophia Lee"
          image="https://via.placeholder.com/150"
          description="Fullstack engineer interested in cloud technologies and AI."
        />
      </div>
    </div>
  );
};



export default App;

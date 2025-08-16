import React from "react";

interface ProfileCardProps {
  name: string;
  image: string;
  description: string;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ name, image, description }) => {
  return (
    <div className="profile-card">
      <img src={image} alt={name} className="profile-image" />
      <h2 className="profile-name">{name}</h2>
      <p className="profile-description">{description}</p>
    </div>
  );
};

export default ProfileCard;
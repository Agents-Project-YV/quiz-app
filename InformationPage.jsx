import React from 'react';

const InformationPage = () => {
  const userData = {
    firstname: 'John',
    lastname: 'Doe',
    age: 28,
    email: 'john.doe@example.com',
    phone: '+1234567890'
  };

  return (
    <div className="information-page">
      <h1>User Information</h1>
      <div className="user-details">
        <p><strong>Name:</strong> {userData.firstname} {userData.lastname}</p>
        <p><strong>Age:</strong> {userData.age}</p>
        <p><strong>Email:</strong> {userData.email}</p>
        <p><strong>Phone:</strong> {userData.phone}</p>
      </div>
    </div>
  );
};

export default InformationPage;
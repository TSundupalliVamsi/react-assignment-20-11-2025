import React, { useEffect, useState } from 'react';
import usersData from '../data/users';
import UserCard from './UserCard';

const UsersGrid = () => {
  const [users, setUsers] = useState([]);
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    setUsers(usersData); 
  }, []);

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div>
      <h1>User List</h1>

      <input 
        type="text" 
        placeholder="Search user by name..." 
        onChange={(e) => setKeyword(e.target.value)} 
        className="search"
      />

      <div className="grid">
        {filteredUsers.map(user => (
          <UserCard key={user.id} {...user} />
        ))}
      </div>
    </div>
  );
};

export default UsersGrid;

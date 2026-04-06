import React, { createContext, useState } from "react";

export const UsersContext = createContext();

export function UsersProvider({ children }) {
  const [users, setUsers] = useState([]);

  const adicionaUser = (user) => {
    setUsers([...users, user]);
  };

  const removerUser = (username) => {
    setUsers(users.filter((n) => n.username !== username));
  };

  return (
    <UsersContext.Provider value={{ users, adicionaUser, removerUser }}>
      {children}
    </UsersContext.Provider>
  );
}

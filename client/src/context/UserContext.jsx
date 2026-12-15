import { createContext, useState } from "react";

//makes a section that any component in the app can read from
const UserContext = createContext(null);

//fills the context section
export const UserProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(null); //the signed in user starts with no-one

  //check with basic authorization for user email and password
  const signIn = async (credentials) => {
    const encodedCredentials = btoa(
      `${credentials.emailAddress}:${credentials.password}`
    );

    const response = await fetch("http://localhost:5000/api/users", {
      headers: {
        Authorization: `Basic ${encodedCredentials}`,
      },
    });

    if (response.status === 200) {
      const user = await response.json();
      setAuthUser({ ...user, password: credentials.password });
      return user;
    } else if (response.status === 401) {
      return null;
    } else {
      throw new Error();
    }
  };

  //set the user back to null or no-one
  const signOut = () => {
    setAuthUser(null);
  };

  return (
    //the children refer to any components wrapped
    <UserContext.Provider value={{ authUser, actions: { signIn, signOut } }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContext;

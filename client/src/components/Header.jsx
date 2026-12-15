import { useContext } from "react";
import { Link } from "react-router-dom";

import UserContext from "../context/UserContext";

const Header = () => {
  //pulls out both the signed in user and the actions
  const { authUser, actions } = useContext(UserContext);

  //ternary shows a welcome message to user if user exists otherwise directs them back to signup/sign in page
  //the onClick runs the signout function which clears the authUser
  //to="/" returns them to homepage
  return (
    <header>
      <div className="wrap header--flex">
        <h1 className="header--logo">
          <Link to="/">Courses</Link>
        </h1>
        <nav>
          {authUser ? (
            <ul className="header--signedin">
              <li>
                Welcome, {authUser.firstName} {authUser.lastName}!
              </li>
              <li>
                <Link to="/" onClick={actions.signOut}>
                  Sign Out
                </Link>
              </li>
            </ul>
          ) : (
            <ul className="header--signedout">
              <li>
                <Link to="/signup">Sign Up</Link>
              </li>
              <li>
                <Link to="/signin">Sign In</Link>
              </li>
            </ul>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;

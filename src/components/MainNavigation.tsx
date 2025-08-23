import { NavLink } from "react-router-dom";

function MainNavigation() {
  return (
    <header className="mt-6 mx-25 bg-radial from-gray-100 to-75%">
      <nav>
        <ul>
          <li>
            <NavLink to="/" end>
              <p className="font-bold text-2xl">Home</p>
            </NavLink>
          </li>
        </ul>
      </nav>
      <h1 className="text-center text-6xl font-extrabold text-gray-600 ">
        Crypto Tracker
      </h1>
    </header>
  );
}

export default MainNavigation;

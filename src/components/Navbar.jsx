import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav">
      <h2 className="logo">Funngro</h2>
      <div>
        <Link to="/">Company</Link>
        <Link to="/teen">For Teens</Link>
      </div>
    </nav>
  );
}

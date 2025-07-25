import { Link } from "react-router";

export default function Example2() {
  return (
    <div>
      Page 2
      <ul>
        <li>
          <Link to="/dash">Example 2</Link>
        </li>

        <li>
          <Link to="/">Logout</Link>
        </li>
      </ul>
    </div>
  );
}

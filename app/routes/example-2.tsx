import { Link } from "react-router";

import { Button } from "~/components/ui/button";
import { useSignOut } from "~/hooks/use-sign-out";

export default function Example2() {
  const signOut = useSignOut();

  return (
    <div>
      Page 2
      <ul>
        <li>
          <Link to="/dash">Example 2</Link>
        </li>

        <li>
          <Button onClick={signOut}>Logout</Button>
        </li>
      </ul>
    </div>
  );
}

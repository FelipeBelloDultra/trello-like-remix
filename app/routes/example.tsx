import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";

import { useTRPC } from "~/lib/trpc/react";

export default function Example() {
  const trpc = useTRPC();
  const { data } = useQuery(trpc.greeting.test.queryOptions());
  console.log(data);

  return (
    <div>
      Page 1
      <ul>
        <li>
          <Link to="/dash/example-2">Example 1</Link>
        </li>
      </ul>
    </div>
  );
}

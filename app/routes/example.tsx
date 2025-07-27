import { Link } from "react-router";

export default function Example() {
  // const trpc = useTRPC();
  // const { data } = useQuery(trpc.greeting.test.queryOptions());
  // console.log(data);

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

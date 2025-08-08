import { useNavigate } from "react-router";
import { useShallow } from "zustand/react/shallow";

import { signOut as authClientSignOut } from "~/lib/auth.client";
import { useStore } from "~/lib/store";

export function useSignOut() {
  const navigate = useNavigate();
  const { setSignedOut } = useStore(
    useShallow((state) => ({
      setSignedOut: state.authentication.setSignedOut,
    })),
  );

  return () => {
    authClientSignOut().then(() => {
      setSignedOut();
      navigate("/", {
        replace: true,
      });
    });
  };
}

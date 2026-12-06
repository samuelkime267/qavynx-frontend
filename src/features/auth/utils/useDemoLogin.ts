import { useAuth } from "@/stores";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { demoLoginRequest } from "../services";
import { AppError } from "@/utils";

export default function useDemoLogin(
  setError?: React.Dispatch<React.SetStateAction<string | undefined>>,
) {
  const navigate = useNavigate();
  const { setToken, setUser } = useAuth();

  const mutation = useMutation({
    mutationFn: demoLoginRequest,
    onSuccess: ({ token, user }) => {
      const {
        authProvider,
        email,
        _id: id,
        name,
        profilePicture,
        username,
        isEmailVerified,
      } = user;

      setToken(token.accessToken);
      setUser({
        authProvider,
        email,
        id,
        name,
        profilePicture,
        username,
        isEmailVerified,
      });
      navigate("/dashboard");
    },
    onError: (error) => {
      setError?.(
        error instanceof AppError ? error.message : "Something went wrong",
      );
    },
  });

  return {
    startDemo: () => {
      setError?.(undefined);
      mutation.mutate();
    },
    isLoading: mutation.isPending,
  };
}

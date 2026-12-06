import { useAuth } from "@/stores";
import { useNavigate } from "react-router-dom";
import { RegisterSchema, type RegisterSchemaType } from "../schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type Resolver } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { registerRequest } from "../services";
import { AppError } from "@/utils";

export default function useRegister(
  setError: React.Dispatch<React.SetStateAction<string | undefined>>,
) {
  const navigate = useNavigate();
  const { setToken, setUser } = useAuth();

  const {
    formState: { errors },
    handleSubmit,
    register,
    setError: setFieldError,
    clearErrors,
  } = useForm<RegisterSchemaType>({
    resolver: zodResolver(
      RegisterSchema,
    ) as unknown as Resolver<RegisterSchemaType>,
  });

  const authMutation = useMutation({
    mutationFn: registerRequest,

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
      if (error instanceof AppError) {
        if (error.fieldErrors?.length) {
          error.fieldErrors.forEach(({ field, message }) => {
            setFieldError(
              field as "name" | "username" | "email" | "password" | "confirmPassword",
              { type: "server", message },
            );
          });
          return;
        }
        setError(error.message);
        return;
      }

      setError("Something went wrong");
    },
  });

  const submit = handleSubmit((bodyData: RegisterSchemaType) => {
    setError(undefined);
    clearErrors();
    authMutation.mutate(bodyData);
  });

  return {
    formErrors: errors,
    register,
    submit,
    isLoading: authMutation.isPending,
  };
}

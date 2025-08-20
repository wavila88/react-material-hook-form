import { useMutation } from "@tanstack/react-query";
import type { userLoginRequest } from "../types/user";
import { useNavigate } from "react-router-dom";

export const useLogin = () => {

    const navigate = useNavigate();
    const mutation = useMutation({
        mutationKey: ['login'],
        mutationFn: async (user: userLoginRequest) => {
            const response = await fetch('https://localhost:7134/api/Auth/Login', {
                method: 'POST',
                body: JSON.stringify(user),
                credentials: 'include',//This allow to create cookie
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            if (response.ok) {
                const data = await response.json();
                navigate("/pokemon"); // Redirect to the Pokemon page after successful login
                return data;
            }
            throw new Error('Login failed');
        }
    });

    return mutation;
}
import { useQuery } from "@tanstack/react-query";


const useGetPokemons = () => {

    const query = useQuery({
        queryKey: ['pokemon'],
        queryFn: async () => {
            //const response = await fetch("https://pokeapi.co/api/v2/pokemon/");
            const response = await fetch("https://localhost:7134/Pokemon", {
                credentials: 'include',
                headers: {
                    "Accept": "*/*"
                }
            });
            debugger
            if (response.ok) {
                return response.json();
            }
            throw ("Error getting pokemons");
        }
    });
    return query;
};

export default useGetPokemons;

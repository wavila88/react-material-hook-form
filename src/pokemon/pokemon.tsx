import useGetPokemons from "./apiCalls/useGetPokemon";

function Pokemon(): any {
    const query = useGetPokemons();

    return (
        <>
            {query.isLoading
                ? <h1>Loading...</h1>
                : <h2>{JSON.stringify(query.data)}</h2>

            }
        </>
    );
}

export default Pokemon;
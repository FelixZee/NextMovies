import Movies from "@/components/Movies";

const token = process.env.TMDB_TOKEN;

async function fetchSearch(query) {

    const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}&include_adult=false&language=en-US&page=1`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    return await res.json();
}

export default async function SearchPage({ searchParams }) {
    const resolvedSearchParams = await searchParams;
    const q = resolvedSearchParams.q || "";

    const searchResults = await fetchSearch(q);

    return (
        <div>
            <h3 className="font-bold border-b mb-4 pb-2 text-xl">
                Search Results for: "{q}"
            </h3>


            {searchResults.results && searchResults.results.length > 0 ? (
                <Movies movies={searchResults.results} />
            ) : (
                <p className="text-gray-500 mt-4">No movies found for "{q}".</p>
            )}
        </div>
    );
}
import Movies from "@/components/Movies";

const token = process.env.TMDB_TOKEN;

async function fetchMovies(id) {
    const res = await fetch(`https://api.themoviedb.org/3/discover/movie?with_genres=${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return await res.json();
}

export default async function Home({ params }) {
    const { name, id } = await params;
    const byGenres = await fetchMovies(id);
    const genreName = decodeURIComponent(name);

    return (
        <>
            <h3 className="font-bold border-b mb-4 bp-2 text-xl">Genre: { genreName }</h3>
            <Movies movies={byGenres.results}/>
        </>
    )
}
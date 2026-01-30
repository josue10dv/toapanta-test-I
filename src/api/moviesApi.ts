import { Movie } from "../types/movies";
import { http } from "./https";


export async function getMovies(params: {
    q: string;
}) {
    const res = await http.get<Movie[]>(params.q);
    return res.data;
}
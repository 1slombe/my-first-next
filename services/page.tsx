import { Root2 } from '@/@types/page';
import axios from 'axios';

export async function getApi() {
    const response = await axios.get(
        "https://api.tvmaze.com/search/shows?q=all"
    )
    return response.data
}

export async function getOneApi() {
    const response = await axios.get(
        "https://api.tvmaze.com/search/shows?q="
    )
    return response.data
}
const fetchMovies = async (searchQuery:Root2) => {
  const url = searchQuery ? `https://api.tvmaze.com/search/shows?q=${searchQuery}` : `https://api.tvmaze.com/shows`;
    
  const response = await axios.get(url);
  return response.data;
};
export default fetchMovies
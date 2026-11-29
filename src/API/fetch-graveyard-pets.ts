import { END_POINTS } from "./api-endpoints";

export default async function fetchGraveyardPets(offset: number, limit: number, accessToken: string) {
    const res = await fetch(`${END_POINTS.graveyard}/${offset}/${limit}`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        }
    });
    return res;
};
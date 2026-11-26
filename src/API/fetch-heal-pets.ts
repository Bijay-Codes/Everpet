import { END_POINTS } from "./api-endpoints";

export default async function fetchHealPet(accessToken: string, petId: string) {
    const response = await fetch(END_POINTS.healPet, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            petId: petId
        })
    });
    return response;
}
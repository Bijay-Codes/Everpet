import { END_POINTS } from "./api-endpoints";

export default async function fetchAdoptPet(accessToken: string, petId: string) {
    const res = await fetch(END_POINTS.adoptPet, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            petId: petId
        })
    });
    return res;
};
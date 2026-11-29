const API_URL = import.meta.env.VITE_API_URL;
if (!API_URL) throw new Error('VITE_API_URL is not set');


export const END_POINTS = {
    login: `${import.meta.env.VITE_API_URL}/auth/login`,
    register: `${import.meta.env.VITE_API_URL}/auth/register`,
    refresh: `${import.meta.env.VITE_API_URL}/auth/refresh`,
    createPet: `${import.meta.env.VITE_API_URL}/petstore/createpet`,
    allUserPets: `${import.meta.env.VITE_API_URL}/petstore/pets`,
    getCreatableSpecies: `${import.meta.env.VITE_API_URL}/petstore/species`,
    storePets: `${import.meta.env.VITE_API_URL}/petstore/`,
    abandonPet: `${import.meta.env.VITE_API_URL}/petstore/abandon`,
    feedPet: `${import.meta.env.VITE_API_URL}/petstore/feed`,
    play: `${import.meta.env.VITE_API_URL}/petstore/playwith`,
    adoptPet: `${import.meta.env.VITE_API_URL}/petstore/adoptpet`,
    healPet: `${import.meta.env.VITE_API_URL}/petstore/healpet`,
    graveyard: `${import.meta.env.VITE_API_URL}/petstore/graveyard`
} as const; 
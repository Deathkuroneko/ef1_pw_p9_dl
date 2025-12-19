import axios from 'axios';

const API_URL = 'https://randomuser.me/api/';

const consumirAPI = async () => {
    const resp = await axios.get(API_URL).then(r => r.data);
    return resp.results;
};

export async function obtenerCandidato() {
    return await consumirAPI();
}
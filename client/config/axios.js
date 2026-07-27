import axios from 'axios';
import { apiUrl } from './environment';

const instance = axios.create({
    baseURL: apiUrl,
});

export default instance;

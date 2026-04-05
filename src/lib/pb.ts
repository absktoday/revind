import PocketBase from 'pocketbase';
import { env } from '$env/dynamic/public';

// Use PUBLIC_POCKETBASE_URL from env or fallback to localhost
export const pb = new PocketBase(env.PUBLIC_POCKETBASE_URL || 'http://127.0.0.1:8090');

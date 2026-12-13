import {error, redirect} from '@sveltejs/kit';
import {GetAccount, HasAPIToken} from '../../../wailsjs/go/app/App';
import type { LayoutLoad } from './$types';
import { AUTH_DEP } from '#lib/auth.ts';
import { mark } from '#lib/bench.ts';

// Guards every route in the (app) group: no API token → /welcome.
export const load: LayoutLoad = async ({ depends }) => {
    depends(AUTH_DEP);

    if (!(await HasAPIToken())) {
        redirect(307, '/welcome');
    }

    try {
        // First Wodify API call on launch; api_end is marked when the Clients list arrives.
        mark('api_start');
        return { account: await GetAccount() };
    } catch (err) {
        const e = err as { type?: string; message?: string } | string;
        const isObjectError = typeof e === 'object';
        if (isObjectError && e?.type === 'unauthorized') {
            redirect(307, '/welcome')
        }
        error(502, isObjectError ? (e?.message ?? 'Failed to load account') : e)
    }
};
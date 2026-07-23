'use server';

import qs from 'query-string'
import {error} from "next/dist/build/output/log";

//console.log("----------------------------------------")
//console.log(process.env)
//console.log("----------------------------------------")

const BASE_URL = process.env.COINGECKO_BASE_URL!;
const API_Key = process.env.COINGECKO_API_Key!;

if (!BASE_URL) { throw new Error('No COINGECKO_BASE_URL provided'); }
if (!API_Key) { throw new Error('No COINGECKO_API_Key provided'); }

export async function fetchCoinGecko<T>(
    endpoint: string,
    params?: QueryParams,
    revalidate = 60
):Promise<T> {
    console.log(endpoint, params)
    const url = qs.stringifyUrl({
        url:`${BASE_URL}/${endpoint}`,
        query: params,
    }, {skipEmptyString: true, skipNull: true});

    const response = await fetch(url, {
        headers: {
            //"x-cg-pro-api-key": API_Key,
            "x-cg-demo-api-key": API_Key,
            "Content-Type": "application/json",
        },
        next: { revalidate }
    })

    if (!response.ok) {
        const errorBody: CoinGeckoErrorBody = await response.json()
            .catch((error) => {console.error(error)});
        console.error(errorBody)
        throw new Error(`API Error: ${response.status}: ${
            errorBody.error || response.statusText}`);
    }

    return response.json()
}
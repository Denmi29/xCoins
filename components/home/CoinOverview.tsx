import React from 'react';
import {fetchCoinGecko} from "@/lib/coingecko.actions";
import {formatCurrency} from "@/lib/utils";
import Image from "next/image"
import CandlestickChart from '../CandlestickChart';

export default async function CoinOverview() {
    let coin;
    let coinOHLCData;
    let coinId = 'ethereum'
    try {
        [   coin, 
            coinOHLCData
        ] = await Promise.all([
            await fetchCoinGecko<CoinDetailsData>(`/coins/${coinId}`, {
                dex_pair_format: 'symbol'
            }),
            
            await fetchCoinGecko<OHLCData[]>(`/coins/${coinId}/ohlc`, {
                vs_currency: 'usd',
                days: 1,
                precision: 'full'
            })
            
        ])
        console.log(coin)
        console.log(coinOHLCData)
    } catch (error) {
        console.error("Error fetching coin info:", error);
        return <CoinOverviewFallback/>
    }
    return (
        <div id="coin-overview">
            <CandlestickChart data={coinOHLCData} coinId={`${coinId}`}>
            <div className="header">
                <Image src={coin.image.large}
                       width={56} height={56}
                       alt={coin.name}/>
                <div className="info">
                    <p>{coin.name} / {coin.symbol.toUpperCase()}</p>
                    <h1>{formatCurrency(coin.market_data.current_price.usd, 'USD', 'ro-RO')}</h1>
                </div>
            </div>
            </CandlestickChart>
        </div>
    );
}

export function CoinOverviewFallback(){
    return (
        <div id="coin-overview-fallback" className="bg-amber-950">
            <div className="header pt-2">
                <div className="header-image skeleton"/>
                <div className="info">
                    <div className="header-line-sm skeleton"/>
                    <div className="header-line-lg skeleton"/>
                </div>
            </div>
            <div className="chart">
                <div className="chart-skeleton skeleton"></div>
            </div>
        </div>
    )
}
import React from 'react';
import {TrendingDown, TrendingUp} from "lucide-react";
import {cn} from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import DataTable from "@/components/DataTable";
import {fetchCoinGecko} from "@/lib/coingecko.actions";

const trendingCoins_columns: DataTableColumn<TrendingCoin>[] = [
    {
        header: "Name",
        cellClassName: "name-cell",
        cell: (coin, index )=> {
            const item = coin.item
            return(
                <Link href={`/coins/${item.large}`} className="flex gap-2">
                    <Image className=""
                           src={item.large} alt={item.name} width={24} height={24}/>
                    <span className="">{item.name}</span>
                </Link>
            )
        }
    },
    {
        header: "24h Change ",
        cellClassName: "name-cell",
        cell: (coin, index )=> {
            const item = coin.item
            const isTrendingUp = item.data.price_change_percentage_24h.usd > 0
            return(
                <div className={cn('price-change', 'flex gap-2',
                    isTrendingUp ? 'text-green-600':'text-red-600')}>
                    <p>
                        {isTrendingUp ? <TrendingUp width={24} height={24}/>
                            : <TrendingDown width={24} height={24}/>}
                    </p>
                    <p>{item.data.price_change_percentage_24h.usd.toFixed(2)}</p>
                </div>
            )
        }
    },
    {
        header: "Price",
        cellClassName: "price-cell",
        cell: (coin, index )=> coin.item.data.price.toFixed(2)
    },
]

const trendingCoins_dummy: TrendingCoin[] = [
    {
        item: {
            id: 'bitcoin',
            name: "Bitcoin",
            symbol: "BTC",
            market_cap_rank: 1,
            thumb: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
            large: "https://assets.coingecko.com/coins/images/1/large/bitcoin.png",
            data: {
                price: 3406.06,
                price_change_percentage_24h: {
                    usd: -2.4
                }
            }
        }
    },
    {
        item: {
            id: 'ethereum',
            name: "Ethereum",
            symbol: "ETH",
            market_cap_rank: 2,
            thumb: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
            large: "https://assets.coingecko.com/coins/images/279/large/ethereum.png",
            data: {
                price: 1205.37,
                price_change_percentage_24h: {
                    usd: 3.4
                }
            }
        }
    }
]

export default async function TrendingCoins() {
    let trendingCoins;
    try {
        trendingCoins = await fetchCoinGecko<{ coins: TrendingCoin[] }>(
            '/search/trending', undefined, 300)
    }catch(error) {
        console.error("Error fetching trending coins:", error);
        return <div>Trading coins fetching failed</div>
    }
    return (
        <div>
            <p>Trending Coins</p>
            <div id="trending-coins">
                <DataTable
                    columns={trendingCoins_columns}
                    data={trendingCoins.coins.slice(0,6) || []}
                    rowKey={(coin) => coin.item.id}
                    tableClassName="trending-coins-table"
                />
            </div>
        </div>
    );
}
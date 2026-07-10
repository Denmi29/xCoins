'use client'

import React from 'react';

import Link from "next/link";
import Image from "next/image";
import {usePathname} from "next/navigation";
import {cn} from "@/lib/utils";

function Header() {
    const pathName = usePathname()
    return (
        <header>
            <div className="main-container inner bg-amber-200">
                <Link href="/">
                    <Image src="/coinpulse/logo.png" alt="logo" width={40} height={40}/>
                </Link>
                <nav>
                    <Link href="/" className={cn('nav-link', {
                        'is-active': pathName === '/',
                        'is-home': true,
                    })}>Home</Link>
                    <p className="bg-pink-300">Search Modal</p>
                    <Link href="/coins" className={cn('nav-link', {
                        'is-active': pathName === '/coins'
                    })}>All Coins</Link>
                </nav>
            </div>
        </header>
    );
}

export default Header;
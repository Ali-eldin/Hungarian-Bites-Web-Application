"use client";

import React from 'react';
import Menu from './Menu';
import Link from 'next/link';
import CartIcon from './CartIcon';
import Image from 'next/image';
import UserLinks from './UserLinks';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

const NavBar = () => {
  const router = useRouter();
  const { data: session } = useSession();

  return (
    <div className='h-12 text-[#00897B] p-4 flex items-center justify-between border-b-2 border-b-[#00897B] uppercase md:h-24 lg:px-20 xl:px-40'>
      {/* ADD NEW PRODUCT ICON */}
      {session?.user?.isAdmin && (
        <button
          onClick={() => router.push("/add")}
          className="text-2xl text-white mr-4 cursor-pointer rounded-full bg-[#00897B] w-10 h-10 flex items-center justify-center shadow-md hover:bg-[#00695C]"
          aria-label="Add New Product"
        >
          +
        </button>
      )}
      {/* LEFT LINKS */}
      <div className="hidden md:flex gap-4 flex-1">
        <Link href="/">Homepage</Link>
        <Link href="/menu">Menu</Link>
        <Link href="/">Contact</Link>
      </div>
      {/* LOGO */}
      <div className='text-xl md:font-bold flex-1 md:text-center'>
        <Link href="/">Hungarian Bites</Link>
      </div>
      {/* MOBILE MENU */}
      <div className="md:hidden">
        <Menu/>
      </div>
      {/* RIGHT LINKS */}
      <div className="hidden md:flex gap-4 items-center justify-end flex-1">
        <div className="md:absolute top-3 r-2 lg:static flex items-center gap-2 cursor-pointer bg-orange-300 px-1 rounded-md">
          <Image src="/temporary/phone.png" alt="" width={20} height={20}/>
          <span>123 456 78</span>
        </div>
        <UserLinks/>
        <CartIcon/>
      </div>
    </div>
  );
};

export default NavBar;

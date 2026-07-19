"use client"


import React, { useState } from 'react'
import Image from 'next/image'
import Link from "next/link";
import CartIcon from './CartIcon';
const links = [
    {id:1, title: "Homepage", url: "/"},
    {id:2, title: "Menu", url: "/menu"},
    {id:3, title: "Contact", url: "/"},
];

const Menu = () => {
    const [open,setOpen] = useState(false);

    //TEMPORARY
    const user = false;

  return (
    <div>
      {!open ? (
        <Image src="/temporary/open1.png" alt="" width={20} height={20} onClick={()=>setOpen(true)}/>
        ) : (
      <Image src="/temporary/closer.png" alt="" width={20} height={20} onClick={()=>setOpen(false)}/>
      )}
      {open && //(
      <div className="bg-[#00897B] text-white absolute left-0 top-24 w-full h-[calc(100vh-6rem)] flex flex-col gap-8 items-center justify-center text-3xl z-10">
        {links.map((item) => (
            <Link href={item.url} key={item.id} onClick={()=>setOpen(false)}>
                {item.title}
            </Link>
            ))}
            {!user ?(
                 <Link href="/login"onClick={()=>setOpen(false)}>Login</Link> 
            ) : (
            <Link href="/orders"onClick={()=>setOpen(false)}>Orders</Link>
            )}
            <div href="/cart"onClick={()=>setOpen(false)}>
                <CartIcon/>
            </div>
      </div>}
    </div>

  );
};

export default Menu

// Leftmost nav containing list of friends

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";

const friends = [
    { id: 1, href: "/friend1", name: "Alice", pfp: "/pfp1.png" },
    { id: 2, href: "/friend2", name: "Bob", pfp: "/pfp2.png" },
    { id: 3, href: "/friend3", name: "Charlie", pfp: "/pfp3.png" },
    { id: 4, href: "/friend4", name: "Diana", pfp: "/pfp4.png" },
    { id: 5, href: "/friend5", name: "Eve", pfp: "/pfp5.png" },
];

const FriendNav = () => {
  const pathname = usePathname();

  return (
    // <nav>
    //   <ul>
    //     <li>
    //         <Link href="/all-activities">All activities</Link>
    //     </li>
    //     <h1>Competitors</h1>
    //     {friends.map(friend => (
    //       <li key={friend.id}>
    //         <Link href={friend.href}>{friend.name}</Link>
    //       </li>
    //     ))}
    //   </ul>
    // </nav>
    <div>
        <button data-drawer-target="default-sidebar" data-drawer-toggle="default-sidebar" aria-controls="default-sidebar" type="button" className="inline-flex items-center p-2 mt-2 ms-3 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600">
        <span className="sr-only">Open sidebar</span>
        </button>

        <aside id="default-sidebar" className="fixed top-0 left-0 z-40 w-64 h-screen transition-transform -translate-x-full sm:translate-x-0" aria-label="Sidebar">
        <div className="h-full px-3 py-4 overflow-y-auto bg-white">
            <ul className="space-y-2 font-medium">
                <li>
                    <a href="#" className="flex items-center p-2 text-gray-900 rounded-lg hover:bg-gray-100 group">
                    <span className="ms-3">All activities</span>
                    </a>
                </li>
                <hr className="my-2 border-gray-300" />
            </ul>
             <div className="flex-1 overflow-y-auto">
            {friends.map((friend) => (
                <div
                    key={friend.id}
                    className="flex items-center px-4 py-2 cursor-pointer text-gray-900 rounded-lg hover:bg-gray-100">
                    <img
                    src={friend.pfp}
                    // alt={friend.name}
                    />
                    <span className="truncate">{friend.name}</span>
                </div>
                ))}
            </div>
        </div>
        </aside>
    </div>
  );
};

export default FriendNav;

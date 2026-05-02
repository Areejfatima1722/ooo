"use client";
import { useState } from "react";

export default function Page(){
  const img={
    home:"https://images.unsplash.com/photo-1558611848-73f7eb4001a1",
    programs:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
    trainers:"https://images.unsplash.com/photo-1594737625785-c5f43c4d5c7d",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  } as const;
  type PageKey = keyof typeof img;
  const [page,setPage]=useState<PageKey>("home");

  return(
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      <nav className="flex justify-between p-4 bg-black">
        <h1>Fitness</h1>
        <div className="flex gap-6">
          {["home","programs","trainers","contact"].map(p=>(
            <button key={p} onClick={()=>setPage(p as PageKey)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-black mt-auto">© 2026</footer>
    </div>
  );
}
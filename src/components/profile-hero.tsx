"use client";

import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function ProfileHero() {

  const defaultAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar-placeholder');
  
  return (
    <div className="relative w-full h-48 md:h-64 flex items-center justify-center text-white overflow-hidden">
      <Image 
        src="https://picsum.photos/seed/herobg/1200/400" 
        alt="Hero background" 
        fill 
        style={{ objectFit: 'cover' }}
        className="brightness-75"
        data-ai-hint="landscape abstract"
      />
      <div className="relative z-10 flex flex-col items-center gap-4">
        <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
          <AvatarImage src={defaultAvatar?.imageUrl} alt="Shrikant Muthyala" data-ai-hint="person face" />
          <AvatarFallback>SM</AvatarFallback>
        </Avatar>
        <h2 className="text-3xl font-bold tracking-wider text-shadow">SHRIKANT MUTHYALA</h2>
      </div>
      <style jsx>{`
        .text-shadow {
          text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        }
      `}</style>
    </div>
  )
}

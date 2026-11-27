"use client";

import Header from "@/components/header";
import FormDados from "@/components/formDados";
import { useState } from 'react'


export default function Home() {

  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="flex flex-col flex-1 justify-center bg-zinc-50 font-sans dark:bg-black">
      <Header setIsOpen={setIsOpen}/>
      <FormDados isOpen={isOpen} setIsOpen={setIsOpen}/>
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        
        
      </main>
    </div>
  );
}

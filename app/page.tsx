"use client";

import Header from "@/components/header";
import FormDados from "@/components/formDados";
import ListaCarregamento from "@/components/listaCarregamento";
import { useState } from 'react'


export default function Home() {

  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="flex min-h-screen w-full flex-col bg-zinc-50 font-sans dark:bg-black">
      <Header setIsOpen={setIsOpen}/>
      <FormDados isOpen={isOpen} setIsOpen={setIsOpen}/>
      <ListaCarregamento />
      <main className="flex flex-1 flex-col items-center justify-center text-center bg-white dark:bg-black">
        <p className="text-7xl font-bold">Para Iniciar Clique no +</p>
        
      </main>
    </div>
  );
}

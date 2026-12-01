"use client";

import { useState, FormEvent } from "react";
import Buttons from "./buttons";
import { createDadosCarregamento } from "@/actions/dadosCarregamentoActions";


interface FormDadosProps {
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function FormDados({isOpen,setIsOpen}:FormDadosProps){


    const [name, setName] = useState("");
    const [email, setEmail] = useState("")
    const [description, setDescription] = useState("")

    function handleSubmit(event: FormEvent<HTMLFormElement>){
        event.preventDefault();

        const data = {
            name,
            email,
            description
        }

        console.log(data);

        setIsOpen(false)

        createDadosCarregamento();


    }

    if(!isOpen) return null;

    return(
        <div className="relative">
            {isOpen && (
                <div className="absolute right-0 top-full mt-2
                                z-50 w-80 rounded-xl border border-grey-600 bg-blue-700
                                p-5 text-white shadow-2xl">

                    <form 
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-4 rounded-lg border p-6">

                        <h1 className="text-2xl font-bold">Insira a Rota</h1>

                        <div className="flex flex-col gap-2">

                            <label htmlFor="name">Nome</label>

                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Digite seu nome"
                                className="rounded-lg border p-3"
                                required 
                            />

                            <label htmlFor="email">E-mail</label>

                            <input
                                id="email"
                                type="text"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Digite seu e-mail"
                                className="rounded-lg border p-3"
                                required 
                            />

                            <label htmlFor="description">Descrição</label>

                            <textarea
                                id="description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="Digite sua descrição"
                                className="rounded-lg border p-3"
                                rows={4}
                            />

                            <Buttons action={() => setIsOpen(false)} nomeButtonConfirma="Processar" nomeButtonCancela="Cancelar"/>

                        </div>

                    </form>

                </div>
                
            )}
            
        </div>
    )
}

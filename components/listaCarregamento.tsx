"use client";
import { getListDadosCarregamento } from "@/actions/dadosCarregamentoActions";
import { ChevronRight, Minimize2, Maximize2, LoaderCircle } from "lucide-react";

import { useState } from "react";

export default function ListaCarregamento() {
  const [exibeLista, setExibeLista] = useState(false);

  const dadosList = getListDadosCarregamento();

  const exibeTudo = dadosList.length > 0;

  return (
    <div className="relative">
      {exibeTudo && (
        <div className="right-0 mt-2 z-40 flex flex-col overflow-hidden absolute w-100">
          <div
            onClick={() => setExibeLista(!exibeLista)}
            className="flex items-center justify-between text-white p-4 bg-red-700  cursor-pointer"
          >
            <p className="font-bold text-xl">Em carregamento</p>
            {exibeLista && <Minimize2 />}
            {!exibeLista && <Maximize2 />}
            
          </div>

          {exibeLista && (
            <div className="w-100 h-full bg-blue-700 overflow-hidden transition-all duration-300 ease-in-out">
              {dadosList.map((item) => {
                return (
                  <div
                    key={item.pedido}
                    className={`border-4 ${item.carregamento == 100 ? "border-green-700 cursor-pointer" : "border-yellow-500"}  bg-white text-black h-30 p-3`}
                  >
                    <div className="flex flex-row justify-between items-center">
                      <div className="flex flex-col gap-4">
                        <p className="text-xl font-bold">
                          Pedido: {item.pedido} - Rota: {item.rota}
                        </p>
                        <p className="text-md">
                          Carregamento: {item.carregamento}%
                        </p>
                      </div>
                      <div className="text-black">
                        {item.carregamento == 100 && <ChevronRight className="size-10"/>}
                        {item.carregamento != 100 && <LoaderCircle className="animate-spin size-10" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

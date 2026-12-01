import { dadosCarregamentoList } from "@/mocks/dadosCarregamentoMocks";
import type { DadosCarregamento } from "@/types/dadosCarregamento";

export function createDadosCarregamento(): DadosCarregamento {

    if(getListDadosCarregamentoDiferente100() >= 9){
        converte50pra100()
    }

    const dadoCarregamento : DadosCarregamento = {
        pedido: Math.floor(Math.random() * 100) + 1,
        rota: crypto.randomUUID.toString(),
        carregamento: Math.random() < 0.5 ? 50 : 100
    };
    dadosCarregamentoList.push(dadoCarregamento);
    dadosCarregamentoList.sort((a, b) => a.pedido - b.pedido);
    return dadoCarregamento;
}

export function getListDadosCarregamento(): DadosCarregamento[] {
    return dadosCarregamentoList;
}

function getListDadosCarregamentoDiferente100():number {
    const listaNao100 = dadosCarregamentoList.filter(item => item.carregamento != 100);
    return listaNao100.length
}

function converte50pra100(){
    const valorNao100 = dadosCarregamentoList.find(item => item.carregamento != 100);

    if(valorNao100){
        valorNao100.carregamento = 100
    }
}
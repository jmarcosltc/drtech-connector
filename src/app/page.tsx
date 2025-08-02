'use client';

import SettingsButton from '@/components/SettingsButton';
import { useState } from 'react';
import { toast } from 'react-hot-toast/headless';
import { v4 as uuidv4 } from 'uuid';

interface NotaFiscalItem {
  uniqueKey?: string;
  nfi_id: number;
  NFI_EMPRESA: string;
  NFI_PRODUTO: string;
  NFI_DESCRICAO: string;
  NFI_QUANTIDADE: number;
  NFI_VALOR_UNITARIO: number;
  NFI_UNIDADE: string;
  NFI_FATOR_CONVERSAO: number;
  NFI_QTDE_CONVERSAO: number;
  NFI_ICMS_VALOR: number;
  NFI_VALOR_TOTAL: number;
  venda_novo: number;
}

export default function Home() {
  const [notaFiscal, setNotaFiscal] = useState<NotaFiscalItem[]>([]);
  const [nfNumero, setNfNumero] = useState('');
  const [frete, setFrete] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleBuscar = async () => {
    setLoading(true);
    setError('');
    try {
      const config = JSON.parse(localStorage.getItem("firebirdConfig") || "{}");

      if (!config.database || !config.user || !config.password) {
        setError("Configuration is missing some fields.");
        return;
      }

      config.nf_numero = nfNumero;

      const response = await fetch('/api/db/frete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(config),
      });

      console.log(response);

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Erro desconhecido');
      }

      const data = await response.json();
      const dataWithUUID = data.map((item: any) => ({
        ...item,
        uniqueKey: uuidv4(),
        venda_novo: item.venda_novo || 0
      }));

      setNotaFiscal(dataWithUUID);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVendaNovoChange = (key: string, value: number) => {
    setNotaFiscal((prev) =>
      prev.map((item) =>
        item.uniqueKey === key ? { ...item, venda_novo: value } : item
      )
    );
  };

  const handleSalvar = async () => {
    toast.error('Nao implementado ainda.');
  };

  return (
    <div className="w-full max-w-7xl px-4">
  <div className="bg-white text-gray-800 rounded-2xl shadow-2xl p-8">
    <h2 className="text-4xl font-bold text-center mb-8">Nota Fiscal</h2>

    <div className="flex flex-col md:flex-row items-center gap-4 justify-center mb-8">
      <input
        type="text"
        value={nfNumero}
        onChange={(e) => setNfNumero(e.target.value)}
        placeholder="Número da Nota Fiscal"
        className="border border-gray-300 bg-gray-50 text-gray-800 px-4 py-2 rounded-lg w-full md:w-80 focus:ring-2 focus:ring-[#1e0bd0]"
      />
      <button
        onClick={handleBuscar}
        className="bg-[#1e0bd0] hover:bg-blue-800 text-white px-6 py-2 rounded-lg transition w-full md:w-auto shadow-md"
      >
        {loading ? 'Buscando...' : 'Buscar'}
      </button>
    </div>

    {notaFiscal.length > 0 && (
      <>
        <div className="flex items-center gap-4 mb-6">
          <label className="text-gray-700 text-lg font-medium">Frete:</label>
          <input
            type="number"
            value={frete}
            onChange={(e) => setFrete(Number(e.target.value))}
            className="border border-gray-300 bg-gray-50 text-gray-800 px-3 py-2 rounded-lg w-32 focus:ring-2 focus:ring-[#1e0bd0]"
          />
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-md">
          <table className="min-w-full text-sm text-gray-600 bg-white rounded-xl">
            <thead className="bg-gray-100 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left">Produto</th>
                <th className="px-4 py-3 text-left">Descrição</th>
                <th className="px-4 py-3 text-center">Qtde</th>
                <th className="px-4 py-3 text-center">Valor Total</th>
                <th className="px-4 py-3 text-center">Valor Unitario</th>
                <th className="px-4 py-3 text-center">Custo Bruto</th>
                <th className="px-4 py-3 text-center">Frete Unitario</th>
                <th className="px-4 py-3 text-center">Venda Novo</th>
              </tr>
            </thead>
            <tbody>
              {notaFiscal.map((item) => {
                const custoBruto = (item.NFI_QUANTIDADE * item.NFI_QTDE_CONVERSAO) / item.NFI_VALOR_UNITARIO
                const freteUnitario = item.NFI_VALOR_TOTAL / item.NFI_QUANTIDADE + frete;

                return (
                  <tr key={item.uniqueKey} className="border-t hover:bg-gray-50">
                    <td className="px-4 py-3">{item.NFI_PRODUTO}</td>
                    <td className="px-4 py-3">{item.NFI_DESCRICAO}</td>
                    <td className="px-4 py-3 text-center">{item.NFI_QUANTIDADE}</td>
                  
                    <td className="px-4 py-3 text-center">{item.NFI_VALOR_TOTAL.toFixed(2)}</td>
                    <td className="px-4 py-3 text-center">{item.NFI_VALOR_UNITARIO.toFixed(2)}</td>
                    <td className="px-4 py-3 text-center">{custoBruto.toFixed(2)}</td>
                    <td className="px-4 py-3 text-center">{freteUnitario.toFixed(2)}</td>
                    <td className="px-4 py-3 text-center">
                      <input
                        type="number"
                        value={item.venda_novo}
                        onChange={(e) => handleVendaNovoChange(item.uniqueKey!, parseFloat(e.target.value))}
                        className="border border-gray-300 bg-gray-50 text-gray-800 px-2 py-1 rounded-md w-24 focus:ring-2 focus:ring-[#1e0bd0]"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex justify-center mt-8">
          <button
            onClick={handleSalvar}
            className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg shadow-md transition"
          >
            Salvar
          </button>
        </div>
      </>
    )}

    {error && <p className="text-red-500 mt-6 text-center">{error}</p>}
  </div>
  <SettingsButton />
</div>

  );
}

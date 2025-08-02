"use client";

import toast from 'react-hot-toast';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getConnection } from '@/firebird/database/connection';
import { Cog6ToothIcon } from '@heroicons/react/24/solid';

export default function FirebirdConfigPage() {

    const router = useRouter();
    const [form, setForm] = useState({
        host: '127.0.0.1',
        port: '3050',
        database: '',
        user: 'SYSDBA',
        password: 'masterkey',
    });
    const [configLoaded, setConfigLoaded] = useState(false);

    useEffect(() => {
        const savedConfig = localStorage.getItem('firebirdConfig');
        if (savedConfig) {
            setForm(JSON.parse(savedConfig));
        }
        setConfigLoaded(true);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const fullFilePath = `C:\\UpSystem\\Dados\\${e.target.files[0].name}`;
            setForm({ ...form, database: fullFilePath });
        }
    };

    const handleSave = () => {
        localStorage.setItem('firebirdConfig', JSON.stringify(form));
        toast.success('Configurações salvas com sucesso!');
    };

    const testConnection = async () => {
        try {
            const config = JSON.parse(localStorage.getItem("firebirdConfig") || "{}");
            let message;

            if (!config.database || !config.user || !config.password) {
                message = "Configuration is missing some fields.";
                return;
            }

            const res = fetch('/api/db', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(config),
            });

            toast.promise(res, {
                loading: 'Testando conexão...',
                success: (res) => {
                    if (res.ok) {
                        return 'Conexão bem-sucedida!';
                    } else {
                        throw new Error(json.error || 'Erro desconhecido');
                    }
                },
                error: (err) => `Falha na conexão: ${err.message}`,
            });
            const json = await (await res).json();
            console.log('Connection response:', json);
        } catch (err) {
            console.error('Connection failed:', err);
            toast.error('Falha na conexão.');
        }
    };

    return (

        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div className="bg-white text-gray-800 rounded-xl shadow-2xl w-full max-w-lg p-8">
                <div className="flex items-center gap-3 mb-8">
                    <Cog6ToothIcon className="h-7 w-7 text-gray-700" />
                    <h1 className="text-2xl font-bold">Configurar Firebird</h1>
                </div>

                <div className="flex flex-col gap-5">
                    <input
                        name="host"
                        value={form.host}
                        onChange={handleChange}
                        placeholder="Host"
                        className="border border-gray-300 bg-gray-50 px-4 py-3 rounded-lg focus:ring-2 focus:ring-[#1e0bd0] focus:outline-none"
                    />
                    <input
                        name="port"
                        value={form.port}
                        onChange={handleChange}
                        placeholder="Port"
                        className="border border-gray-300 bg-gray-50 px-4 py-3 rounded-lg focus:ring-2 focus:ring-[#1e0bd0] focus:outline-none"
                    />
                    <input
                        name="database"
                        type="file"
                        onChange={handleFileChange}
                        accept=".fdb"
                        className="border border-gray-300 bg-gray-50 px-4 py-3 rounded-lg focus:ring-2 focus:ring-[#1e0bd0] focus:outline-none"
                    />
                    <input
                        name="user"
                        value={form.user}
                        onChange={handleChange}
                        placeholder="User"
                        className="border border-gray-300 bg-gray-50 px-4 py-3 rounded-lg focus:ring-2 focus:ring-[#1e0bd0] focus:outline-none"
                    />
                    <input
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Password"
                        className="border border-gray-300 bg-gray-50 px-4 py-3 rounded-lg focus:ring-2 focus:ring-[#1e0bd0] focus:outline-none"
                    />

                    <button
                        onClick={handleSave}
                        className="bg-neutral-800 text-white py-3 rounded-lg shadow hover:bg-neutral-700 transition"
                    >
                        Salvar Configurações
                    </button>
                    <button
                        onClick={testConnection}
                        disabled={!configLoaded}
                        className="bg-neutral-200 text-neutral-800 py-3 rounded-lg shadow hover:bg-neutral-300 transition disabled:opacity-50"
                    >
                        Testar Conexão
                    </button>
                </div>
            </div>
        </div>
    );
}

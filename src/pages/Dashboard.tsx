import { useState, useEffect, useCallback } from 'react';
import { Plus } from 'lucide-react';
import { Website } from '../types';

import WebsiteCard from '../components/WebsiteCard';
import StatusBadge from '../components/StatusBadge';
import AddWebsiteModal from '../components/AddWebsiteModal';
import EmptyState from '../components/EmptyState';

import { useMonitoring } from '../hooks/useMonitoring';
import { createWebsite, deleteWebsite, fetchWebsites, persistWebsites } from '../services/websiteService';

export default function Dashboard() {
    const [websites, setWebsites] = useState<Website[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [infoMessage, setInfoMessage] = useState<string | null>(null);

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handlePersistWebsites = useCallback(async (updated: Website[]) => {
        try {
            await persistWebsites(updated);
        } catch (error) {
            console.error('Failed to persist monitoring results:', error);
            setErrorMessage('Não foi possível sincronizar os dados de monitoramento.');
        }
    }, []);

    useMonitoring(websites, setWebsites, {
        onWebsitesUpdated: handlePersistWebsites
    });

    useEffect(() => {
        const loadWebsites = async () => {
            try {
                const { websites: data, fromCache } = await fetchWebsites();
                setWebsites(data);
                setInfoMessage(fromCache ? 'Modo offline: exibindo dados armazenados no dispositivo.' : null);
            } catch (error) {
                console.error('Failed to fetch websites from Supabase:', error);
                setErrorMessage('Não foi possível carregar os websites monitorados.');
            } finally {
                setIsLoading(false);
            }
        };

        loadWebsites();
    }, []);

    const handleAddWebsite = useCallback(async (website: Pick<Website, 'name' | 'url'>) => {
        try {
            setErrorMessage(null);
            const newWebsite = await createWebsite(website);
            setWebsites(prevWebsites => [...prevWebsites, newWebsite]);
            setIsModalOpen(false);
        } catch (error) {
            console.error('Failed to add website via Supabase:', error);
            setErrorMessage('Não foi possível adicionar o website. Tente novamente.');
            throw new Error('Não foi possível adicionar o website. Tente novamente.');
        }
    }, []);

    const handleDeleteWebsite = useCallback(async (id: number) => {
        try {
            setErrorMessage(null);
            await deleteWebsite(id);
            setWebsites(prevWebsites => prevWebsites.filter(w => w.id !== id));
        } catch (error) {
            console.error('Failed to delete website via Supabase:', error);
            setErrorMessage('Não foi possível remover o website. Tente novamente.');
        }
    }, []);

    const overallStatus = websites.length > 0
        ? websites.every(w => w.status === 'operational') ? 'operational' : 'degraded'
        : 'operational';

    const averageUptime = websites.length > 0
        ? Math.round((websites.reduce((acc, curr) => acc + curr.uptime, 0) / websites.length) * 100) / 100
        : 0;

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
            <main className="container mx-auto px-4 py-8">
                {errorMessage && (
                    <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                        {errorMessage}
                    </div>
                )}
                {infoMessage && !errorMessage && (
                    <div className="mb-6 rounded-lg border border-blue-500/20 bg-blue-500/10 px-4 py-3 text-sm text-blue-200">
                        {infoMessage}
                    </div>
                )}

                {isLoading ? (
                    <div className="flex min-h-[50vh] items-center justify-center text-slate-300">
                        Carregando websites...
                    </div>
                ) : websites.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
                                <h3 className="text-lg font-medium mb-2">System Status</h3>
                                <StatusBadge status={overallStatus} />
                            </div>

                            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
                                <h3 className="text-lg font-medium mb-2">Average Uptime</h3>
                                <p className="text-3xl font-bold text-blue-400">{averageUptime}%</p>
                            </div>

                            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
                                <h3 className="text-lg font-medium mb-2">Monitored Services</h3>
                                <p className="text-3xl font-bold text-purple-400">{websites.length}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {websites.map(website => (
                                <WebsiteCard
                                    key={website.id}
                                    website={website}
                                    onDelete={() => handleDeleteWebsite(website.id)}
                                />
                            ))}
                        </div>
                    </>
                ) : (
                    <EmptyState />
                )}

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="fixed bottom-8 right-8 flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 transition-colors px-6 py-3 rounded-full font-medium shadow-lg"
                >
                    <Plus className="h-5 w-5" />
                    Add Website
                </button>
            </main>

            <AddWebsiteModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={handleAddWebsite}
            />
        </div>
    );
}

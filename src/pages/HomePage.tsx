import React, { lazy, Suspense, useEffect, useState } from 'react';
import PlayerCard from '../components/PlayerCard';
import { User } from 'lucide-react';
import { getAllAudience } from '@/api/player';
import { HttpStatusCode } from 'axios';
import { showToast } from '@/utils/Toast';
import { TOAST_TYPE } from '@/constants/ToastType';
import { PlayerInterface } from '@/interfaces/player.interface';
const Header = lazy(() => import('@/components/Navigation/Header')) ;

const HomePage: React.FC = () => {
    const [players, setPlayers] = useState<PlayerInterface[]>([])
    const [isLoading, setIsLoading] = useState<boolean>(false);

    useEffect(() => {
        fetchAllPlayers();
    }, [])

    async function fetchAllPlayers() {
        setIsLoading(true);
        const response = await getAllAudience();
        if(response.status === HttpStatusCode.Ok) {
            setPlayers(response.data)
            console.log(response.data)
        } else {
            showToast({
                type: TOAST_TYPE.ERROR,
                message: "Erreur lors de la récuperation des joueurs !"
            })
        }
        setIsLoading(false);
    }
    return (
        <div className='py-20 px-36'>
            <Suspense fallback={<div className='text-white z-50 fixed top-0 left-0 px-4 py-2 flex items-center justify-center  bg-second-custom text-center w-full'>Chargement...</div>}>
                <Header />
            </Suspense>
            <div className='flex items-center gap-2 mb-4'>
                <div><User /></div>
                <div className='font-bold text-xl'>Chelsea's squad this season</div>
            </div>
            {
                isLoading && <div className='text-center my-10 text-xs'>Chargement...</div>
            }
            <div className='grid grid-customized justify-center gap-5'>
            {
                players && Array.isArray(players) && !isLoading && players.map((player: PlayerInterface, index: any) => {
                    return <PlayerCard player={player} key={index} />
                })
            }
            </div>
        </div>
    )
}

export default HomePage;
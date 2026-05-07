import Header from '@/components/Navigation/Header';
import React, { useEffect, useState } from 'react';
import PlayerCard from '../components/PlayerCard';
import { User } from 'lucide-react';
import { getAllAudience } from '@/api/player';
import { HttpStatusCode } from 'axios';
import { showToast } from '@/utils/Toast';
import { TOAST_TYPE } from '@/constants/ToastType';
import { PlayerInterface } from '@/interfaces/player.interface';


const HomePage: React.FC = () => {
    const [players, setPlayers] = useState<PlayerInterface[]>([])

    useEffect(() => {
        fetchAllPlayers();
    }, [])

    async function fetchAllPlayers() {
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
    }
    return (
        <div className='py-20 px-36'>
            <Header />
            <div className='flex items-center gap-2 mb-4'>
                <div><User /></div>
                <div className='font-bold text-xl'>Chelsea's squad this season</div>
            </div>
            <div className='grid grid-customized justify-center gap-5'>
            {
                players && players.map((player: PlayerInterface, index: any) => {
                    return <PlayerCard player={player} key={index} />
                })
            }
            </div>
        </div>
    )
}

export default HomePage;
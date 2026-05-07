import { PlayerInterface } from "@/interfaces/player.interface";
import { Dot } from "lucide-react";

interface ItemProps {
  player: PlayerInterface;
}

const PlayerCard: React.FC<ItemProps> = ({ 
  player
}) => {
  return (
    <div className="group border cursor-pointer ease-in-out duration-300 transition-all hover:bg-blue-700 relative rounded w-60 bg-white text-left overflow-hidden">
        <div className="flex flex-col justify-between h-80 m-3 overflow-hidden hover:overflow-visible">
            <div className="text-gray-400 text-8xl font-bold"> { player.shirt } </div>
            <img src={player.profile} className="w-56 object-cover absolute bottom-0 z-0 -right-20" alt="Player photo" />
            <div className="h-12 z-40">
              <div className="text-black h-full transition-all duration-500 ease-in-out hover:transform hover:-translate-y-24">
                  <div className="text-md">
                      { player.name }
                  </div>  
                  <div className="flex justify-left items-center gap-1 z-30 mb-4">
                    <img src={player.nationality.flagUrl} className="w-6 h-4 object-cover" alt="Player photo" />
                    <div className="font-bold uppercase">
                      { player.nationality.name }
                    </div>    
                  </div>
                    {
                      player.position === "GK" ?
                        <div className="border rounded p-2 bg-gray-200">
                          <div className="flex items-center gap-1">
                            <Dot />
                            <div className="font-semibold">{player.stats.matches} match(s)</div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Dot />
                            <div className="font-semibold">{player.stats.saves} sauvetage(s)</div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Dot />
                            <div className="font-semibold">{player.stats.goalsAgainst} but(s) encaissé(s)</div>
                          </div>
                        </div>
                      :
                        <div className="border rounded p-2 bg-gray-400">
                          <div className="flex items-center gap-1">
                            <Dot />
                            <div className="font-semibold">{player.stats.matches} match(s)</div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Dot />
                            <div className="font-semibold">{player.stats.goals} but(s)</div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Dot />
                            <div className="font-semibold">{player.stats.assists} passe(s) décisive(s)</div>
                          </div>
                        </div>
                    }
              </div>
            </div>
        </div>
    </div>
  );
};

export default PlayerCard;

export interface PlayerInterface {
    _id: string;
    age: string;
    height: string;
    weight: string;
    name: string;
    shirt: number;
    position: string;
    profile: string;
    nationality: {
        flagUrl: string;
        name: string;
        _id: string;
    }
    stats: {
        _id: string;
        assists: number;
        goals: number;
        goalsAgainst: number;
        matches: number;
        saves: number;
        player: string;
    }
}
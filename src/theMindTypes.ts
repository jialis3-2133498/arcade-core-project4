export type GameStatus = 'waiting' | 'playing' | 'finished';
export type GameResult = 'won' | 'lost' | 'abandoned' | null;
export type Player = {
    playerId: string,
    username: string,
    connected: boolean
};
export type GameState = {
    roomId: string,
    creatorId: string,
    status: GameStatus,
    result: GameResult,
    players: Player[],
    level: number,
    lives: number,
    hands: Record<string, number[]>,
    pile: number[]
};
export type ClientPlayer = Player & {
    cardCount: number
};

export type ClientGameState = {
    roomId: string,
    creatorId: string,
    status: GameStatus,
    result: GameResult,
    players: ClientPlayer[],
    level: number,
    lives: number,
    pile: number[],
    hand: number[]
};

export type ClientMessage = 
    | {
        type: 'authenticate';
        ticket: string;
    }
    | {
        type: 'join_room';
        roomId: string;
    }
    | {
        type: 'start_game';
        roomId: string;
    }
    | {
        type: 'play_card';
        roomId: string;
        level: number;
        card: number;
    }
    | {
        type: 'leave_room';
        roomId: string;
    }
    ;

export type ServerMessage = 
    | {
        type: 'authenticated';
        playerId: string; 
    }
    | {
        type: 'room_state';
        state: ClientGameState;
    }
    | {
        type: 'error';
        code: string;
        message: string;
    };
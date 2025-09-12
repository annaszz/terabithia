import {Reservation, RoomStatus} from '../entities.js';
import {rooms, saveReservations} from '../data/data-store.js';

export function reserva(dailyRate, days, guest, numberRoom){
    
    if (dailyRate < 0 || days < 0) {
        console.log('valor invalido');
        return null;
    }

    let room = rooms.find(r => r.numberRoom === numberRoom);

    if(!room){
        console.log(`quarto ${numberRoom} não encontrado`);
        return null;
    }

    if(room.status === RoomStatus.OCCUPIED){
        console.log(`o quarto ${room.numberRoom} já está ocupado`);
        return null;
    }

    const hosp = new Reservation(dailyRate, days, guest, room);
    room.status = RoomStatus.PRE_RESERVED;
    
    saveReservations(hosp);
    
    return hosp;
}


export function suggestRooms(requestedNumberRoom){
    const availableRooms = rooms.filter(r => r.status === RoomStatus.AVAILABLE);       
        
    availableRooms.sort((a, b) => {
            let distA = Math.abs(a.numberRoom - requestedNumberRoom);
            let distB = Math.abs(b.numberRoom - requestedNumberRoom);
            return distA - distB;
        }); 
        
        const sugestedRoom = availableRooms.slice(0, 3); 

        sugestedRoom.forEach(r => {
            console.log(`- Quarto ${r.numberRoom} | Status ${r.status}`);
        });

        return sugestedRoom;
}
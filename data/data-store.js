import {Room, Reservation, RoomStatus} from '../entities.js';

export const rooms = [];
export const reservations = [];

for (let i = 1; i <= 20; i++) {
    const newRoom = new Room(i); 
    rooms.push(newRoom);
}

rooms[1 - 1].status = RoomStatus.OCCUPIED; 
rooms[2 - 1].status = RoomStatus.OCCUPIED;
rooms[4 - 1].status = RoomStatus.OCCUPIED;
rooms[6 - 1].status = RoomStatus.OCCUPIED;
rooms[7 - 1].status = RoomStatus.OCCUPIED;
rooms[8 - 1].status = RoomStatus.OCCUPIED;
rooms[9 - 1].status = RoomStatus.OCCUPIED;


export function getRooms(){
    return rooms;
}

export function saveReservations(reservation){
    return reservations.push(reservation);
}

export function getReservations(){
    return reservations;
}


export const RoomStatus = Object.freeze({
    AVAILABLE: 'available',
    OCCUPIED: 'occupied',
    PRE_RESERVED: 'pre-reserved'
})

export class Room {
    constructor(numberRoom){
        this.numberRoom = numberRoom;
        this.status = RoomStatus.AVAILABLE;
    }
}

export class Reservation  {
    constructor(dailyRate, days, guest, room) {
        this.days = days;
        this.dailyRate = dailyRate;
        this.guest = guest;
        this.room = room;
    }
}

import {reserva, suggestRooms} from './service/reservation-function.js';
import { getReservations, getRooms } from './data/data-store.js';
import readline from 'readline-sync';

console.log(getRooms());

// console.log(getReservations());

// const dailyRate = parseFloat(readline.question('Digite o valor da diaria: '))
// const days = parseInt(readline.question('Digite os dias de hospedagem: '))
// const guest = readline.question('Digite o nome do hospede: ');
// let roomNumber = parseInt(readline.question('Digite o numero do quarto: '))

// const newReservation = reserva(dailyRate, days, guest, roomNumber);

// if (!newReservation) {
//     console.log('\nNão foi possível completar a reserva.');
    
//     // Chamamos a função de sugestão
//     const suggestedRooms = suggestRooms(roomNumber);
    
//     roomNumber = parseInt(readline.question('Por favor, escolha um dos quartos sugeridos: '), 10);

// }

reserva(20, 10, "Anna", 4);

console.log(getReservations());

console.log(getRooms());
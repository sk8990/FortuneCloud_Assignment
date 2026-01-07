import {addStudents, viewStudents} from './student.js';
import {register, login} from './employee.js'

addStudents('Sarthak Kothavale', 'sarthak@gmail.com', 'Pune', '1234567890');
addStudents('Vighnesh Borhade', 'vighnesh@gmail.com', 'Mumbai', '9876543210');
viewStudents();

console.log('--- Employee Operations ---');

register('Amit More', 'amit@fortune.com', 'password123', '9876543210');
register('sneha patil','sneha@fortune.com', 'password456', '9876543211');

login('amit@fortune.com', 'password123');
login('sneha@fortune.com', 'password56');
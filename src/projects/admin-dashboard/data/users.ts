export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  status: 'Active' | 'Inactive';
  joinedDate: string;
}

export const users: User[] = [
  {
    id: 1,
    firstName: 'Jon',
    lastName: 'Snow',
    email: 'jon@example.com',
    role: 'Admin',
    status: 'Active',
    joinedDate: '2026-01-10',
  },
  {
    id: 2,
    firstName: 'Cersei',
    lastName: 'Lannister',
    email: 'cersei@example.com',
    role: 'User',
    status: 'Active',
    joinedDate: '2026-02-15',
  },
  {
    id: 3,
    firstName: 'Jaime',
    lastName: 'Lannister',
    email: 'jaime@example.com',
    role: 'Editor',
    status: 'Inactive',
    joinedDate: '2026-03-20',
  },
  {
    id: 4,
    firstName: 'Arya',
    lastName: 'Stark',
    email: 'arya@example.com',
    role: 'User',
    status: 'Active',
    joinedDate: '2026-04-05',
  },
  {
    id: 5,
    firstName: 'Daenerys',
    lastName: 'Targaryen',
    email: 'daenerys@example.com',
    role: 'Admin',
    status: 'Active',
    joinedDate: '2026-05-12',
  },
  {
    id: 6,
    firstName: 'Robb',
    lastName: 'Stark',
    email: 'robb@example.com',
    role: 'User',
    status: 'Inactive',
    joinedDate: '2026-06-18',
  },
  {
    id: 7,
    firstName: 'Sansa',
    lastName: 'Stark',
    email: 'sansa@example.com',
    role: 'Editor',
    status: 'Active',
    joinedDate: '2026-07-22',
  },
  {
    id: 8,
    firstName: 'Tyrion',
    lastName: 'Lannister',
    email: 'tyrion@example.com',
    role: 'User',
    status: 'Active',
    joinedDate: '2026-08-14',
  },
  {
    id: 9,
    firstName: 'Bran',
    lastName: 'Stark',
    email: 'bran@example.com',
    role: 'User',
    status: 'Inactive',
    joinedDate: '2026-09-09',
  },
  {
    id: 10,
    firstName: 'Piyush',
    lastName: 'Sharma',
    email: 'piyush@example.com',
    role: 'User',
    status: 'Active',
    joinedDate: '2026-09-09',
  },
  {
    id: 11,
    firstName: 'Akshay',
    lastName: 'Kumar',
    email: 'kumar@example.com',
    role: 'User',
    status: 'Active',
    joinedDate: '2026-09-09',
  },
  {
    id: 12,
    firstName: 'Himesh',
    lastName: 'Reshamia',
    email: 'himesh@example.com',
    role: 'User',
    status: 'Inactive',
    joinedDate: '2026-09-09',
  },
  {
    id: 13,
    firstName: 'Allu',
    lastName: 'Arjun',
    email: 'himesh@example.com',
    role: 'User',
    status: 'Inactive',
    joinedDate: '2026-09-09',
  },
];

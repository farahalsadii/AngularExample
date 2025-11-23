import { Injectable } from '@angular/core';
import { User } from '../user-card/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private users: User[] = [
    {
      name: 'Farah Alsadi',
      email: 'farah@example.com',
      age: 23,
    },
    {
      name: 'khalid rami',
      email: 'khaled@example.com',
      age: 45,
    },
    {
      name: 'fares sami',
      email: 'fares@example.com',
      age: 32,
    },
  ];
  getUsers(): User[] {
    return this.users;
  }
}

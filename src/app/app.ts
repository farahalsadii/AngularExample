import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserCard } from "./user-card/user-card";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UserCard],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  currentUser = {
    name: 'lama sami',
    email: 'lama@example.com',
    age: 30,
  };
}

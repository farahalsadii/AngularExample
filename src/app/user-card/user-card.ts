import { Component, Input } from '@angular/core';
import { User } from './user.model';
import { UserService } from '../Services/user-service';
import { CommonModule } from '@angular/common';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-user-card',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-card.html',
  styleUrl: './user-card.scss',
})
export class UserCard {
  @Input() user!: User;
  constructor(private _service: UserService) {}
  users!: User[];
  UserForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required]),
  });

  get name(): AbstractControl {
    return this.UserForm.controls.name;
  }
  get email(): AbstractControl {
    return this.UserForm.controls.email;
  }
  
  ngOnInit() {
    this.users = this._service.getUsers();
  }

  onSubmit() {
    console.warn(this.UserForm.value);
  }
}

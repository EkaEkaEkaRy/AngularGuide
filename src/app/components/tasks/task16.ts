import {Component} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-task16',
  template: `
    <h2>Profile Form</h2>
    <form [formGroup]="profileForm" (ngSubmit)="handleSubmit()">
        <label>
            Name
            <input type="text" formControlName="name" />
        </label>
        <label>
            Email
            <input type="email" formControlName="email" />
        </label>
        <button type="submit">Submit</button>
    </form>
  `,
  imports: [ReactiveFormsModule],
})
export class Task16 {
    profileForm = new FormGroup({
        name: new FormControl(''),
        email: new FormControl(''),
    });

    handleSubmit() {
        alert(
            this.profileForm.value.name + ' | ' + this.profileForm.value.email
        );
    }
}

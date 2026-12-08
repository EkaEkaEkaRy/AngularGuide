import { Component } from "@angular/core";

@Component({
  imports: [],
  selector: 'app-task6',
  template: ` <img alt="photo" [src]="imageURL" height="100vh"/> `,
})
export class Task6 {
    imageURL : string = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3bgpD7IvZeASyN7W2RVwEx50-SmrYKJZaKAX0QfvKQg&s=10"
}
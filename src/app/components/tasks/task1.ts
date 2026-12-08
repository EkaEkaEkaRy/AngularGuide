import { Component } from "@angular/core";

@Component({
  selector: 'app-task1',
  template: `<p>Город: {{ city }}, население: {{ 1 + 1 }} млн</p>`
})
export class Task1 {
  city = 'Москва';
}

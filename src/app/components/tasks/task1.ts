import { Component } from "@angular/core";

@Component({
  selector: 'app-task1',
  // Двойные фигурные скобки {{ }} выводят значение переменной и вычисляют выражение прямо в шаблоне
  template: `<p>User: {{ username }}, total score: {{ baseScore + 15 }}</p>`
})
export class Task1 {
  username = 'Alex';
  baseScore = 85;
}

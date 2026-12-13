import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-potion',
  template: `
    <!-- Читаем текущее HP через input(), чтобы заблокировать кнопку при полном здоровье -->
    <button (click)="drink()" [disabled]="currentHp() >= 100">
      🧪 Выпить зелье (+25 HP)
    </button>
  `,
})
class HealthPotion {
  // Входной параметр: получаем текущее здоровье от родителя
  currentHp = input.required<number>();
  // Выходное событие: сообщаем родителю, сколько здоровья восстановить
  heal = output<number>();

  drink() {
    this.heal.emit(25);
  }
}

@Component({
  imports: [HealthPotion],
  selector: 'app-task8',
  template: `
    <h3>❤️ Здоровье героя: {{ hp }} / 100</h3>

    <!-- Передаём hp вниз через [currentHp] и ловим событие (heal) снизу -->
    <app-potion [currentHp]="hp" (heal)="restoreHp($event)" />
  `,
})
export class Task8 {
  hp = 30;

  // Обрабатываем событие от дочернего компонента (не даём здоровью превысить 100)
  restoreHp(amount: number) {
    this.hp = Math.min(100, this.hp + amount);
  }
}

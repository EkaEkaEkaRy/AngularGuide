import { Component } from '@angular/core';

@Component({
  selector: 'app-task5',
  template: `
    <label>
       Введите red, yellow или green:
      <input
        #lightInput
        type="text"
        [value]="light"
        (input)="light = lightInput.value.toLowerCase().trim()" />
    </label>

    <div style="margin-top: 12px; font-size: 16px;">
      <!-- @switch проверяет значение light и отображает подходящий блок @case -->
      @switch (light) {
        @case ('red') {
          <span>🔴 Стой! Движение запрещено</span>
        }
        @case ('yellow') {
          <span>🟡 Приготовься, скоро смена сигнала</span>
        }
        @case ('green') {
          <span>🟢 Можно ехать!</span>
        }
        @default {
          <!-- Сработает при любом другом тексте -->
          <span>⚪ Светофор выключен</span>
        }
      }
    </div>
  `,
})
export class Task5 {
  light = 'green';
}

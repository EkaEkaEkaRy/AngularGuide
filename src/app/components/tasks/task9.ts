import { Component, OnInit, OnChanges, OnDestroy, afterNextRender, input, output, signal, SimpleChanges
} from '@angular/core';

@Component({
  selector: 'app-lifecycle-demo',
  template: `
    <div style="border: 1px solid #6366f1; padding: 10px 14px; border-radius: 6px; margin: 10px 0;">
      📦 Компонент активен. Текст: <b>{{ title() }}</b>
    </div>
  `,
})
export class LifecycleDemo implements OnInit, OnChanges, OnDestroy {
  title = input.required<string>();
  stepTriggered = output<string>();

  private stepNumber = 1;
  private constructorLog = ''; // Временное хранилище для сообщения из конструктора

  constructor() {
    // Запоминаем сообщение, так как подписка родителя здесь ещё не активна
    this.constructorLog = `${this.stepNumber}. constructor — создание экземпляра класса`;
    this.stepNumber++;

    afterNextRender(() => {
      this.emitStep('afterNextRender — отрисовка в DOM завершена');
    });

  }

  ngOnChanges(changes: SimpleChanges) {
    // При первом запуске сначала отправляем сохранённое сообщение из конструктора
    if (this.constructorLog) {
      this.stepTriggered.emit(this.constructorLog);
      this.constructorLog = ''; // Очищаем, чтобы не дублировать при следующих обновлениях
    }

    if (changes['title']) {
      const current = changes['title'].currentValue;
      this.emitStep(`ngOnChanges — обновление input ("${current}")`);
    }
  }

  ngOnInit() {
    this.emitStep('ngOnInit — инициализация после получения input');
  }

  ngOnDestroy() {
    this.emitStep('ngOnDestroy — удаление компонента');
  }

  private emitStep(stageName: string) {
    this.stepTriggered.emit(`${this.stepNumber}. ${stageName}`);
    this.stepNumber++;
  }
}




@Component({
  selector: 'app-task9',
  imports: [LifecycleDemo],
  template: `
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      <button (click)="isVisible.set(!isVisible())">
        {{ isVisible() ? '🗑️ Удалить компонент' : '✨ Создать компонент' }}
      </button>

      @if (isVisible()) {
        <button (click)="changeTitle()">🔄 Изменить input</button>
      }

      <button (click)="logs.set([])">🧹 Очистить список</button>
    </div>

    @if (isVisible()) {
      <app-lifecycle-demo 
        [title]="demoTitle()" 
        (stepTriggered)="addLog($event)" />
    }

    <h4>Порядок срабатывания этапов:</h4>
    <div style="font-family: monospace; font-size: 13px; line-height: 1.6;">
      @for (line of logs(); track $index) {
        <div>{{ line }}</div>
      } @empty {
        <div style="color: #6b7280;">Журнал пуст</div>
      }
    </div>
  `,
})
export class Task9 {
  isVisible = signal(true);
  demoTitle = signal('Привет, Angular!');
  logs = signal<string[]>([]);
  private counter = 1;

  changeTitle() {
    this.counter++;
    this.demoTitle.set(`Обновление #${this.counter}`);
  }

  addLog(stepText: string) {
    queueMicrotask(() => {
      this.logs.update(current => [...current, stepText]);
    });
  }
}

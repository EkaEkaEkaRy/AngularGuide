import { Component, signal } from '@angular/core';

interface SimulatedNav {
  urlPreview: string;
  id: string;
  x: string | null;
  role: string | null;
}

@Component({
  selector: 'app-task13',
  standalone: true,
  template: `
    <div style="font-family: sans-serif; font-size: 14px;">
      <!-- Имитация адресной строки браузера для наглядности -->
      <div style="background: #f1f5f9; padding: 6px 10px; border-radius: 6px; margin-bottom: 12px; font-family: monospace; color: #334155;">
        🌐 URL: <b>{{ currentNav() ? currentNav()!.urlPreview : '/' }}</b>
      </div>

      @if (!currentNav()) {
        <div>
          <p style="margin: 0 0 8px 0;"><b>Home Page</b> — нажмите для перехода:</p>
          <div style="display: flex; flex-direction: column; gap: 6px;">
            <span
              (click)="openUser('/user/1', '1', null, null)"
              style="color: #2563eb; text-decoration: underline; cursor: pointer;">
              1. Перейти на /user/1 (параметр пути)
            </span>
            <span
              (click)="openUser('/user/2?x=10', '2', '10', null)"
              style="color: #2563eb; text-decoration: underline; cursor: pointer;">
              2. Перейти на /user/2?x=10 (путь + query-параметр)
            </span>
            <span
              (click)="openUser('/user/3', '3', null, 'Admin')"
              style="color: #2563eb; text-decoration: underline; cursor: pointer;">
              3. Перейти на /user/3 со скрытым state (role: 'Admin')
            </span>
          </div>
        </div>
      } @else {
        <div>
          <p style="margin: 0 0 6px 0;"><b>User Page</b> (полученные данные):</p>
          <ul style="margin: 0 0 10px 0; padding-left: 20px;">
            <li><code>paramMap.get('id')</code>: <b>{{ currentNav()!.id }}</b></li>
            <li><code>queryParamMap.get('x')</code>: <b>{{ currentNav()!.x ?? 'null' }}</b></li>
            <li><code>history.state.role</code>: <b>{{ currentNav()!.role ?? 'undefined' }}</b></li>
          </ul>
          <span
            (click)="currentNav.set(null)"
            style="color: #2563eb; text-decoration: underline; cursor: pointer;">
            ← Вернуться на Home
          </span>
        </div>
      }
    </div>
  `,
})
export class Task13 {
  currentNav = signal<SimulatedNav | null>(null);

  openUser(urlPreview: string, id: string, x: string | null, role: string | null) {
    this.currentNav.set({ urlPreview, id, x, role });
  }
}

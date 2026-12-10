import { computed, Service, Signal } from '@angular/core';
import { Task0 } from '../components/tasks/task0';
import { Task1 } from '../components/tasks/task1';
import { Task10 } from '../components/tasks/task10';
import { Task11 } from '../components/tasks/task11';
import { Task12 } from '../components/tasks/task12';
import { Task13 } from '../components/tasks/task13';
import { Task14 } from '../components/tasks/task14';
import { Task15 } from '../components/tasks/task15';
import { Task16 } from '../components/tasks/task16';
import { Task17 } from '../components/tasks/task17';
import { Task18 } from '../components/tasks/task18';
import { Task2 } from '../components/tasks/task2';
import { Task3 } from '../components/tasks/task3';
import { Task4 } from '../components/tasks/task4';
import { Task5 } from '../components/tasks/task5';
import { Task6 } from '../components/tasks/task6';
import { Task7 } from '../components/tasks/task7';
import { Task8 } from '../components/tasks/task8';
import { Task9 } from '../components/tasks/task9';
import {Guide} from '../models/guide'
import { Task19 } from '../components/tasks/task19';
import { Task20 } from '../components/tasks/task20';
import { Category } from '../models/category';

@Service()
export class GuideService {

  categories: Category[] = [
    {
      id: 1,
      title: 'Основы компонентов и шаблонов',
      color: '#3b82f6', // Синий
    },
    {
      id: 2,
      title: 'Управление потоком (Control Flow)',
      color: '#8b5cf6', // Фиолетовый
    },
    {
      id: 3,
      title: 'Взаимодействие компонентов',
      color: '#06b6d4', // Голубой
    },
    {
      id: 4,
      title: 'Производительность и оптимизация',
      color: '#10b981', // Изумрудный
    },
    {
      id: 5,
      title: 'Маршрутизация (Routing)',
      color: '#f59e0b', // Оранжевый
    },
    {
      id: 6,
      title: 'Работа с формами',
      color: '#ec4899', // Розовый
    },
    {
      id: 7,
      title: 'Сервисы и преобразование данных (Pipes)',
      color: '#6366f1', // Индиго
    },
  ];


  guides: Guide[] = [
    {
        id: 0,
        categoryId: 1,
        title: 'Анатомия компонента',
        describtion: [
          {
            id: 0,
            text: 'Компонент — это базовый строительный блок приложения Angular. Он объединяет TypeScript-класс, HTML-шаблон и CSS-стили. Декоратор @Component задает selector — имя HTML-тега, по которому компонент встраивается на страницу. В Angular можно использовать все возможности CSS и HTML, поддерживаемые браузером. При желании шаблоны и стили можно хранить в отдельных файлах.',
            type: 'p'
          }
        ],
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { Component } from '@angular/core';

@Component({
    selector: 'app-user',
    template: \`<h2>Привет, Angular!</h2>\`,
    styles: [\`h2 { color: #2563eb; }\`]
})
export class App {}`
          }
        ],
        htmlTask: Task0,
    },

    {
        id: 1,
        categoryId: 1,
        title: 'Обновление компонента и интерполяция',
        describtion: [
          {
            id: 0,
            text: 'В Angular логика и поведение компонента определяются в его классе TypeScript. Чтобы использовать свойство класса в шаблоне, необходимо применить синтаксис {{ }}. Это пример интерполяции, являющийся частью синтаксиса шаблонов Angular. Он позволяет делать гораздо больше, чем просто вставлять динамический текст в шаблон: с его помощью можно также вызывать функции, записывать выражения и многое другое.',
            type: 'p'
          }
        ],
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`<p>Город: {{ city }}, население: {{ 1 + 1 }} млн</p>\`
})
export class App {
  city = 'Москва';
}
`
          }
        ],
        htmlTask: Task1,
    },

    {
        id: 2,
        categoryId: 1,
        title: 'Композиция компонентов',
        describtion: [
          {
            id: 0,
            text: 'Сложный интерфейс разбивается на маленькие независимые компоненты, которые вкладываются друг в друга. Чтобы использовать дочерний компонент внутри родительского, его класс нужно добавить в массив imports декоратора @Component, а в шаблоне прописать его тег.',
            type: 'p'
          }
        ],
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { Component } from '@angular/core';
import {User} from './user';

@Component({
  selector: 'app-root',
  template: \` <section><app-user /></section> \`,
  imports: [User],
})
export class App {}
`
          },
          {
            id: 1,
            fileName: 'user.ts',
            content: `
import { Component } from '@angular/core';

@Component({
  selector: 'app-user',
  template: \` Username: {{ username }} \`,
})
export class User {
  username = 'Y/N';
}
`
          },
        ],
        htmlTask: Task2,
    },

    {
        id: 3,
        categoryId: 2,
        title: 'Управление потоком в компонентах: @if',
        describtion: [
          {
            id: 0,
            text: 'Для реализации условного отображения элементов в шаблонах Angular использует синтаксис `@if`. Также в Angular поддерживается встроенный синтаксис шаблонов для определения альтернативного варианта (else) с помощью конструкции @else.',
            type: 'p'
          }
        ],
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`@if (isServerRunning) {
    <span>Yes, the server is running</span>
  } @else {
    <span>No, the server is not running</span>
  } \`,
})
export class App {
  isServerRunning = true;
}
`
          }
        ],
        htmlTask: Task3,
    },

    {
        id: 4,
        categoryId: 2,
        title: 'Управление потоком в компонентах: @for',
        describtion: [
          {
            id: 0,
            text: 'При создании веб-приложений часто возникает необходимость повторить определённый фрагмент кода заданное количество раз — например, если у вас есть массив имён, может потребоваться вывести каждое имя внутри тега `<p>`. Для повторения элементов в шаблоне используется синтаксическая конструкция `@for`.',
            type: 'p'
          }
        ],
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
  @for (user of users; track user.id) {
    <p>{{user.id}}. {{ user.name }}</p>
  }
  \`,
})
export class App {
    users = [
        {id: 0, name: 'Sarah'},
        {id: 1, name: 'Amy'},
        {id: 2, name: 'Rachel'},
        {id: 3, name: 'Jessica'},
        {id: 4, name: 'Poornima'},
    ];
}
`
          }
        ],
        htmlTask: Task4,
    },

    {
        id: 5,
        categoryId: 2,
        title: 'Управление потоком в компонентах: @switch',
        describtion: [
          {
            id: 0,
            text: 'Когда необходимо выбрать один из множества вариантов отображения в зависимости от конкретного значения выражения, в шаблонах Angular используется синтаксис `@switch`. Внутри него определяются ветки `@case` для каждого возможного значения и необязательный блок `@default`, который сработает, если ни одно из условий не подошло.',
            type: 'p'
          }
        ],
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { Component } from "@angular/core";

@Component({
  selector: 'app-root',
  template: \`
  @switch (userRole) {
    @case ('admin') {
      <span>Панель администратора</span>
    }
    @case ('editor') {
      <span>Режим редактирования</span>
    }
    @default {
      <span>Режим просмотра</span>
    }
  }
  \`,
})
export class App {
  userRole = 'admin';
}
`
          }
        ],
        htmlTask: Task5,
    },

    {
        id: 6,
        categoryId: 1,
        title: 'Привязка свойств',
        describtion: [
          {
            id: 0,
            text: 'Привязка свойств (property binding) в Angular позволяет задавать значения для свойств HTML-элементов, компонентов Angular и других объектов. Используйте привязку свойств для динамического присвоения значений свойствам и атрибутам. С её помощью можно, например, управлять состоянием кнопок, программно задавать пути к изображениям или передавать данные между компонентами. Чтобы выполнить привязку к атрибуту элемента, заключите имя атрибута в квадратные скобки.',
            type: 'p'
          }
        ],
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-root',
  // Квадратные скобки [src] связывают свойство тега <img> с переменной imageURL из класса
  template: \` <img alt="photo" [src]="imageURL" /> \`,
})
export class App {
    imageURL : string = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3bgpD7IvZeASyN7W2RVwEx50-SmrYKJZaKAX0QfvKQg&s=10"
}
`
          }
        ],
        htmlTask: Task6,
    },

    {
        id: 7,
        categoryId: 1,
        title: 'Обработка событий',
        describtion: [
          {
            id: 0,
            text: 'Обработка событий позволяет создавать интерактивные функции в веб-приложениях. Как разработчик, вы получаете возможность реагировать на действия пользователя — например, на нажатия кнопок, отправку форм и многое другое. В Angular для привязки к событиям используется синтаксис с круглыми скобками `()`. Чтобы привязаться к событию на определенном элементе, заключите название этого события в круглые скобки и укажите обработчик события.',
            type: 'p'
          }
        ],
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-root',
  // Круглые скобки (mouseenter) и (mouseleave) подписываются на события наведения курсора
  template: \`
    <section (mouseenter)="showSecretMessage()" (mouseleave)="hideSecretMessage()">
      There's a secret message for you, hover to reveal 👀
      <b>{{ message }}</b>
    </section>
  \`,
})
export class App {
    message = '';

    showSecretMessage() {
      this.message = 'Way to go 🚀';
    }

    hideSecretMessage() {
      this.message = '';
    }
}
`
          }
        ],
        htmlTask: Task7,
    },

    {
        id: 8,
        categoryId: 3,
        title: 'Входные свойства компонента (input properties)',
        describtion: [
          {
            id: 0,
            text: 'Иногда при разработке приложений возникает необходимость передать данные в компонент. Эти данные могут использоваться для настройки компонента или, например, для передачи информации от родительского компонента дочернему. В Angular для этого существует понятие «input» (входной параметр). Это аналогично концепции «props» в других фреймворках. Чтобы создать входной параметр, используйте функцию `input()`. Когда потребуется передать значение через такой параметр, это можно сделать в шаблонах, воспользовавшись синтаксисом атрибутов.',
            type: 'p'
          }
        ],
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { Component } from '@angular/core';
import {User} from './user';

@Component({
  imports: [User],
  selector: 'app-root',
  // Передаём значение во входной параметр name дочернего компонента через атрибут
  template: \` <app-user name="Y/N"/>\`,
})
export class App {}
`
          },
          {
            id: 1,
            fileName: 'user.ts',
            content: `
import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-user',
  template: \` <p>The user's name is {{name()}}</p> \`,
})
export class User {
    // Объявляем входной параметр (input), который будет принимать строку от родителя
    name = input<string>();
}`
          }
        ],
        htmlTask: Task8,
    },

    {
        id: 9,
        categoryId: 3,
        title: 'Выходные события компонента (output properties)',
        describtion: [
          {
            id: 0,
            text: 'При работе с компонентами может возникнуть необходимость уведомить другие компоненты о том, что произошло какое-либо событие. Например, пользователь нажал на кнопку, в список был добавлен или из него удален элемент, либо произошло другое важное обновление. В таких случаях компонентам требуется взаимодействовать с родительскими компонентами. В Angular для реализации этого механизма используется функция `output()`. Чтобы создать канал связи от дочернего компонента к родительскому, нужно с помощью функции `output()` инициализировать свойство класса.',
            type: 'p'
          },
          {
            id: 1,
            text: 'Для запуска событий вызывается метод `emit()`. Этот метод генерирует событие того типа, который был задан при определении `output()`.',
            type: 'p'
          }
        ],
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { Component } from '@angular/core';
import {Child} from './child';

@Component({
  imports: [Child],
  selector: 'app-root',
  template: \`
    <app-child (addItemEvent)="addItem($event)"/>
    <p>🐢 all the way down {{ items.length }}</p>
    @for (item of items; track $index) {
      {{item}}
    }
  \`,
})
export class App {
  items = new Array();

  // Метод принимает данные из события дочернего компонента и добавляет их в массив
  addItem(item: string) {
    this.items.push(item);
  }
}
`
          },
          {
            id: 1,
            fileName: 'child.ts',
            content: `
import { Component, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-child',
  styles: \`
    .btn {
      padding: 5px;
    }
  \`,
  template: \` <button class="btn" (click)="addItem()">Add Item</button> \`,
})
export class Child {
    // Создаём канал связи (выходное событие) для отправки строк родительскому компоненту
    addItemEvent = output<string>();

    addItem() {
      // Запускаем событие с помощью emit() и передаём данные ('🐢') родителю
      this.addItemEvent.emit('🐢');
    }
}`
          }
        ],
        htmlTask: Task9,
    },

    {
        id: 10,
        categoryId: 4,
        title: 'Отложенные представления (Deferrable Views)',
        describtion: [
          {
            id: 0,
            text: 'При разработке приложений часто возникает необходимость использовать множество компонентов, однако некоторые из них не обязательно загружать сразу. Например, это могут быть компоненты, расположенные за пределами видимой области экрана, или «тяжелые» элементы, с которыми пользователь начинает взаимодействовать лишь спустя некоторое время. В таких случаях можно отложить их загрузку с помощью механизма «отложенных представлений» (deferrable views).',
            type: 'p'
          },
          {
            id: 1,
            text: 'По умолчанию блок `@defer` загружает компонент (в данном примере — `comments`), когда браузер переходит в состояние покоя.',
            type: 'p'
          },
          {
            id: 2,
            text: 'В блоке `@placeholder` размещается HTML-код, который отображается до начала отложенной загрузки. Содержимое блоков `@placeholder` загружается сразу.',
            type: 'p'
          },
          {
            id: 3,
            text: 'Блок `@loading` предназначен для HTML-кода, который отображается в процессе загрузки контента — когда она уже началась, но еще не завершилась. Содержимое блока `@loading` также загружается немедленно.',
            type: 'p'
          },
          {
            id: 4,
            text: 'Для секций `@placeholder` и `@loading` предусмотрены дополнительные параметры, помогающие избежать «мерцания» интерфейса в тех случаях, когда загрузка происходит очень быстро: для `@placeholder` доступен параметр `minimum`, а для `@loading` — параметры `minimum` и `after`.',
            type: 'p'
          },
          {
            id: 5,
            text: 'Для откладываемых представлений существует ряд условий запуска (триггеров). Так, можно добавить триггер `viewport` (область просмотра) — в этом случае контент начнет загружаться, как только попадет в поле зрения пользователя. Триггер `viewport` лучше всего подходит для контента, расположенного достаточно далеко вниз по странице — так, что до него нужно прокрутить экран.',
            type: 'p'
          },
          {
            id: 6,
            text: 'Возможности этого механизма гораздо шире: доступны различные типы триггеров, предварительная загрузка, а также блоки `@error` для обработки ошибок.',
            type: 'p'
          }
        ],
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { Component } from '@angular/core';
import {Comments} from './comments';

@Component({
  imports: [Comments],
  selector: 'app-root',
  template: \`
    <div>
      <h1>How I feel about Angular</h1>
      <article></article>
      <!-- @defer откладывает загрузку компонента; триггер (on viewport) запустит её, когда блок попадёт на экран -->
      @defer (on viewport) {
        <comments />
      } @placeholder {
       <!-- Отображается сразу до начала загрузки отложенного контента -->
        <p>Future comments</p>
      } @loading (minimum 2s) {
        <!-- Показывается во время загрузки -->
        <p>Loading comments...</p>
      }
    </div>
  \`,
})
export class App {
}
`
          },
          {
            id: 1,
            fileName: 'comments.ts',
            content: `
import { Component } from '@angular/core';

@Component({
  imports: [Comments],
  selector: 'app-root',
  template: \`
    <div>
      <h1>How I feel about Angular</h1>
      <article></article>
      @defer (on viewport) {
        <comments />
      } @placeholder {
        <p>Future comments</p>
      } @loading (minimum 2s) {
        <p>Loading comments...</p>
      }
    </div>
  \`,
})
export class App {
}
`
          }
        ],
        htmlTask: Task10,
    },

    {
        id: 11,
        categoryId: 4,
        title: 'Оптимизация изображений',
        describtion: [
          {
            id: 0,
            text: 'Изображения — важная часть многих приложений, и они часто становятся причиной проблем с производительностью. Оптимизация изображений может быть непростой задачей, но Angular берет большую ее часть на себя благодаря директиве `NgOptimizedImage`.',
            type: 'p'
          },
          {
            id: 1,
            text: 'Чтобы активировать эту директиву, замените атрибут `src` на `ngSrc`. Это касается как статических источников изображений (`src`), так и динамических (`[src]`). Обратите внимание: в примере кода для каждого изображения указаны атрибуты `width` и `height`. Чтобы избежать сдвигов верстки, директива `NgOptimizedImage` требует наличия обоих атрибутов размера. Если вы не можете или не хотите задавать фиксированные ширину и высоту, воспользуйтесь атрибутом `fill` — в этом случае изображение будет вести себя как «фоновое» и заполнит собой родительский элемент. Чтобы такое изображение отображалось корректно, для родительского элемента необходимо задать свойство `position` со значением `relative`, `fixed` или `absolute`.',
            type: 'p'
          },
          {
            id: 2,
            text: 'Одна из важнейших мер для ускорения загрузки — расстановка приоритетов: в первую очередь следует обрабатывать изображения, которые могут оказаться «LCP-элементом» (Largest Contentful Paint) — то есть самым крупным графическим объектом, отображаемым на экране при загрузке страницы. Чтобы сократить время загрузки, добавьте атрибут `priority` к главному изображению или к любым другим элементам, которые могут быть LCP-элементами.',
            type: 'p'
          },
          {
            id: 3,
            text: '`NgOptimizedImage` позволяет настроить загрузчик изображений (image loader) — механизм, который объясняет директиве, как формировать URL-адреса для ваших изображений. Использование загрузчика дает возможность указывать для изображений короткие относительные пути.',
            type: 'p'
          }
        ],
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-root',
  template:\`
    <p>Username: {{ username }}</p>
    <p>Preferred Framework:</p>
    <ul>
      <li>
        Static Image:
        <img ngSrc="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6mw6BE4WH8Nwhoh1ecQsnVT335UqkxmANpkiao6NSUA&s=10" alt="Angular logo" height="30" width="30"/>
      </li>
      <li>
        Dynamic Image:
        <img [ngSrc]="logoUrl" [alt]="logoAlt" height="30" width="30" priority/>
      </li>
    </ul>
  \`,
})
export class App {
  logoUrl = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6mw6BE4WH8Nwhoh1ecQsnVT335UqkxmANpkiao6NSUA&s=10';
  logoAlt = 'Angular logo';
  username = 'Y/N';
}
`
          }
        ],
        htmlTask: Task11,
    },
    {
      id: 12,
      categoryId: 5,
      title: 'Маршрутизация',
      describtion: [
        {
          id: 0,
          text: 'Для большинства приложений рано или поздно наступает момент, когда одной страницы становится недостаточно. В такой ситуации маршрутизация начинает играть важную роль в обеспечении качественного пользовательского опыта.',
          type: 'p'
        },
        {
          id: 1,
          text: 'Чтобы определить маршрут, добавьте объект маршрута в массив `routes` в файле `app.routes.ts`. Этот объект должен содержать:',
          type: 'p'
        },
        {
          id: 2,
          text: 'путь маршрута (который по умолчанию отсчитывается от корневого пути, то есть `/`);',
          type: 'li'
        },
        {
          id: 3,
          text: 'компонент, который должен отображаться при переходе по этому маршруту.',
          type: 'li'
        },
        {
          id: 4,
          text: 'Помимо настройки самих маршрутов, Angular Router позволяет задавать заголовок страницы при переходе пользователя — для этого в определение каждого маршрута нужно добавить свойство `title`.',
          type: 'p'
        },
        {
          id: 5,
          text: 'Директива routerLink заменяет обычный HTML-атрибут href на ссылках. Она перехватывает клик и меняет URL мгновенно средствами Angular, не перезагружая всю страницу и не теряя состояние приложения.',
          type: 'p'
        }
      ],
      exampleTask: [
        {
          id: 0,
          fileName: 'app.routes.ts',
          content: `
import {Routes} from '@angular/router';
import {Home} from './home';
import {User} from './user';

// Массив всех маршрутов приложения, связывающий URL-пути с компонентами
export const routes: Routes = [
  {
    // Пустая строка означает корневой адрес сайта ('/')
    path: '',
    // Автоматически устанавливает заголовок вкладки браузера при переходе на эту страницу
    title: 'App Home Page',
    component: Home,
  },
  {
    // Путь указывается без начального слеша ('user' соответствует адресу '/user')
    path: 'user',
    component: User,
  },
];`
        },
        {
          id: 1,
          fileName: 'app.ts',
          content: `
import {Component} from '@angular/core';
import { RouterLink, RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  template: \`
    <nav>
      <!-- routerLink перехватывает клик и меняет страницу без перезагрузки браузера (вместо href) -->
      <a routerLink="/">Home</a>
      |
      <a routerLink="/user">User</a>
    </nav>
    <!-- Сюда Angular будет динамически подставлять компонент, подходящий под текущий URL -->
    <router-outlet />
  \`,
  imports: [RouterLink, RouterOutlet],
})
export class App {}`
        },
        {
          id: 2,
          fileName: 'home.ts',
          content: `
import {Component} from '@angular/core';

@Component({
  selector: 'app-home',
  template: \` <div>Home Page</div> \`,
})
export class Home {}
`
        },
        {
          id: 3,
          fileName: 'user.ts',
          content: `
import {Component} from '@angular/core';

@Component({
  selector: 'app-user',
  template: \` <div>Username: {{ username }}</div> \`,
})
export class User {
  username = 'Y/N';
}`
        }
      ],
      htmlTask: Task12
    },

    {
      id: 13,
      categoryId: 5,
      title: 'Передача данных при маршрутизации',
      describtion: [
        {
          id: 0,
          text: 'При переходе между страницами часто требуется передать параметры, например, идентификатор выбранного пользователя или настройки фильтрации. В Angular Router для этого есть три основных способа:',
          type: 'p'
        },
        {
          id: 1,
          text: 'Параметры пути (Route Params): часть самого URL (например, `/user/1`). В `app.routes.ts` динамический сегмент обозначается двоеточием (`user/:id`), а передаётся массивом в `[routerLink]="[\'/user\', 1]"`. Отлично подходит для идентификаторов конкретных сущностей.',
          type: 'li'
        },
        {
          id: 2,
          text: 'Query-параметры (Query Params): необязательные параметры после знака вопроса (например, `/user?x=1`). Они не прописываются в `routes`, а передаются через атрибут `[queryParams]="{ x: 1 }"`. Удобны для фильтров, сортировки и поиска.',
          type: 'li'
        },
        {
          id: 3,
          text: 'Состояние навигации (Router State): передача объекта через `[state]="{ secret: \'hidden\' }"`. Данные передаются в памяти браузера и вообще не отображаются в адресной строке URL, однако при обновлении страницы (F5) такое состояние сбрасывается.',
          type: 'li'
        },
        {
          id: 4,
          text: 'Прочитать переданные значения в целевом компоненте можно через сервис `ActivatedRoute` (с помощью `paramMap`, `queryParamMap` и `history.state`) или напрямую через `input()` при включённом `withComponentInputBinding()`.',
          type: 'p'
        }
      ],
      exampleTask: [
        {
          id: 0,
          fileName: 'app.routes.ts',
          content: `
    import { Routes } from '@angular/router';
    import { Home } from './home';
    import { User } from './user';

    export const routes: Routes = [
      {
        path: '',
        component: Home,
      },
      {
        // Двоеточие (:id) объявляет динамический параметр прямо в пути маршрута (/user/1, /user/2)
        // Query-параметры (?x=1) и state здесь указывать не нужно
        path: 'user/:id',
        component: User,
      },
    ];`.trim()
        },
        {
          id: 1,
          fileName: 'home.ts',
          content: `
    import { Component } from '@angular/core';
    import { RouterLink } from '@angular/router';

    @Component({
      selector: 'app-home',
      imports: [RouterLink],
      template: \`
        <h3>Выберите способ перехода:</h3>
        <ul>
          <li>
            <!-- 1. Передача через сегмент пути: сформирует URL /user/1 -->
            <a [routerLink]="['/user', 1]">User 1 (через URL /user/1)</a>
          </li>
          <li>
            <!-- 2. Передача через queryParams: сформирует URL /user/2?x=10 -->
            <a [routerLink]="['/user', 2]" [queryParams]="{ x: 10 }">
              User 2 + Query (?x=10)
            </a>
          </li>
          <li>
            <!-- 3. Передача через state: URL останется /user/3, но данные передадутся скрыто -->
            <a [routerLink]="['/user', 3]" [state]="{ role: 'Admin' }">
              User 3 + скрытый State (без URL)
            </a>
          </li>
        </ul>
      \`,
    })
    export class Home {}`.trim()
        },
        {
          id: 2,
          fileName: 'user.ts',
          content: `
    import { Component, inject } from '@angular/core';
    import { ActivatedRoute, RouterLink } from '@angular/router';

    @Component({
      selector: 'app-user',
      imports: [RouterLink],
      template: \`
        <div>
          <h3>Страница пользователя</h3>
          <p>ID из пути (/user/:id): <b>{{ userId }}</b></p>
          <p>Query-параметр (?x=): <b>{{ queryX ?? 'не передан' }}</b></p>
          <p>Скрытый State (не в URL): <b>{{ hiddenRole ?? 'не передан' }}</b></p>
          <a routerLink="/">← Назад на Home</a>
        </div>
      \`,
    })
    export class User {
      // Внедряем ActivatedRoute для чтения параметров текущего маршрута
      private route = inject(ActivatedRoute);

      // 1. Читаем параметр :id из пути (/user/1 -> '1')
      userId = this.route.snapshot.paramMap.get('id');

      // 2. Читаем query-параметр (?x=10 -> '10')
      queryX = this.route.snapshot.queryParamMap.get('x');

      // 3. Читаем данные, переданные скрыто через [state] (они не видны в адресной строке)
      hiddenRole = history.state?.role;
    }`.trim()
        }
      ],
      htmlTask: Task13
    },


    {
      id: 14,
      categoryId: 6,
      title: 'Формы',
      describtion: [
        {
          id: 0,
          text: 'Формы — важная часть многих приложений, поскольку они позволяют получать пользовательский ввод. В Angular существует два типа форм: управляемые шаблоном (template-driven) и реактивные (reactive).',
          type: 'p'
        },
        {
          id: 1,
          text: 'Чтобы использовать в форме возможности Angular, обеспечивающие привязку данных, необходимо импортировать модуль `FormsModule`.',
          type: 'p'
        },
        {
          id: 2,
          text: 'В `FormsModule` есть директива `ngModel`, которая связывает значение поля ввода со свойством в вашем классе.',
          type: 'p'
        },
        {
          id: 3,
          text: 'Измените поле ввода, добавив директиву `ngModel` — а именно, используйте синтаксис `[(ngModel)]="favoriteFramework"` для привязки к свойству `favoriteFramework`, как показано в примере.',
          type: 'p'
        },
        {
          id: 4,
          text: 'После внесения изменений попробуйте ввести какое-либо значение в поле ввода. Обратите внимание, как оно отображается на экране.',
          type: 'p'
        },
        {
          id: 5,
          text: 'Атрибуты for="framework" у тега <label> и id="framework" у <input> с одинаковым значением явно связывают текстовую подпись с конкретным полем ввода.',
          type: 'p'
        }
      ],
      exampleTask: [
        {
          id: 0,
          fileName: 'app.ts',
          content: `
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-root',
  template: \`
    <p>Username: {{ username }}</p>
    <!-- Значение переменной автоматически обновляется на экране по мере ввода текста -->
    <p>{{ username }}'s favorite framework: {{ favoriteFramework }}</p>
    <label for="framework">
        Favorite Framework:
        <!-- [(ngModel)] обеспечивает двустороннюю привязку между полем ввода и свойством класса -->
        <input id="framework" type="text" [(ngModel)]="favoriteFramework" />
    </label>
  \`,
  imports: [FormsModule],
})
export class App {
  username = 'Y/N';
  // Свойство класса, которое хранит текст, введённый пользователем в поле
  favoriteFramework = '';
}`
        }
      ],
      htmlTask: Task14
    },

    {
      id: 15,
      categoryId: 6,
      title: 'Получение значений элементов формы',
      describtion: [
        {
          id: 0,
          text: 'Чтобы отобразить значение входного параметра в шаблоне, можно воспользоваться синтаксисом интерполяции {{ }} — точно так же, как и для любого другого свойства класса компонента.',
          type: 'p'
        },
        {
          id: 1,
          text: 'Если же вам нужно обратиться к значению входного параметра внутри класса компонента, вы можете сделать это, обратившись к соответствующему свойству класса с помощью ключевого слова `this`.',
          type: 'p'
        }
      ],
      exampleTask: [
        {
          id: 0,
          fileName: 'app.ts',
          content: `
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-root',
  template: \`
    <!-- Используем интерполяцию {{}}, чтобы вывести значение свойства в шаблоне -->
    <p>Framework: {{ favoriteFramework }}</p>
    <label for="framework">
      Favorite Framework:
      <input id="framework" type="text" [(ngModel)]="favoriteFramework" />
    </label>
    <button (click)="showFramework()">Show Framework</button>
  \`,
  imports: [FormsModule],
})
export class App {
  favoriteFramework = '';

  showFramework() {
    // Внутри методов класса обращаемся к свойствам компонента через ключевое слово this
    alert(this.favoriteFramework);
  }
}
`
        }
      ],
      htmlTask: Task15
    },

    {
      id: 16,
      categoryId: 6,
      title: 'Реактивные формы (Reactive Forms)',
      describtion: [
        {
          id: 0,
          text: 'Если вы хотите управлять формами программно, а не полагаться исключительно на шаблон, то реактивные формы (reactive forms) — это то, что вам нужно.',
          type: 'p'
        },
        {
          id: 1,
          text: 'В файле `app.ts` импортируйте `ReactiveFormsModule` из `@angular/forms` и добавьте его в массив `imports` компонента.',
          type: 'p'
        },
        {
          id: 2,
          text: 'В реактивных формах для представления элементов управления (например, полей ввода) используется класс `FormControl`. Angular также предоставляет класс `FormGroup`, который позволяет объединять элементы управления в единый объект, что значительно упрощает работу с объемными формами.',
          type: 'p'
        },
        {
          id: 3,
          text: 'Каждый объект `FormGroup` должен быть привязан к форме с помощью директивы `[formGroup]`.',
          type: 'p'
        },
        {
          id: 4,
          text: 'Кроме того, каждый `FormControl` можно привязать к соответствующему свойству с помощью директивы `formControlName`.',
          type: 'p'
        },
        {
          id: 5,
          text: 'Чтобы получить доступ к данным из `FormGroup`, достаточно обратиться к свойству `value` этого объекта.',
          type: 'p'
        },
        {
          id: 6,
          text: 'Теперь, когда у вас есть доступ к значениям формы, самое время обработать событие отправки (submission) с помощью метода, например, `handleSubmit`. В Angular для этой цели предусмотрен специальный обработчик событий — `ngSubmit`.',
          type: 'p'
        }
      ],
      exampleTask: [
        {
          id: 0,
          fileName: 'app.ts',
          content: `
import {Component} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  template: \`
    <h2>Profile Form</h2>
    <!-- [formGroup] связывает тег <form> с группой в классе, а (ngSubmit) перехватывает отправку формы -->
    <form [formGroup]="profileForm" (ngSubmit)="handleSubmit()">
        <label>
            Name
            <!-- formControlName привязывает <input> к соответствующему FormControl ('name') внутри группы -->
            <input type="text" formControlName="name" />
        </label>
        <label>
            Email
            <input type="email" formControlName="email" />
        </label>
        <button type="submit">Submit</button>
    </form>
  \`,
  imports: [ReactiveFormsModule],
})
export class App {
    // FormGroup объединяет отдельные поля управления (FormControl) в единый программный объект формы
    profileForm = new FormGroup({
        name: new FormControl(''),
        email: new FormControl(''),
    });

    // Метод вызывается при отправке формы через событие (ngSubmit)
    handleSubmit() {
        alert(
            // Обращаемся к свойству .value объекта FormGroup, чтобы получать значения полей в реальном времени
            this.profileForm.value.name + ' | ' + this.profileForm.value.email
        );
    }
}
`
        }
      ],
      htmlTask: Task16
    },

    {
      id: 17,
      categoryId: 6,
      title: 'Валидация форм',
      describtion: [
        {
          id: 0,
          text: 'Еще один распространенный сценарий при работе с формами — необходимость проверки (валидации) введенных данных, чтобы убедиться в их корректности.',
          type: 'p'
        },
        {
          id: 1,
          text: 'В Angular предусмотрен набор инструментов для валидации. Чтобы воспользоваться ими, сначала импортируйте `Validators` из пакета `@angular/forms` в соответствующем компоненте.',
          type: 'p'
        },
        {
          id: 2,
          text: 'Для каждого объекта `FormControl` можно задать валидаторы, которые будут проверять его значения. Например, если вы хотите сделать поле `name` в `profileForm` обязательным для заполнения, используйте `Validators.required`. Для поля `email` в нашей форме Angular необходимо обеспечить, чтобы оно не оставалось пустым и соответствовало формату адреса электронной почты. Этого можно добиться, объединив валидаторы `Validators.required` и `Validators.email` в массив.',
          type: 'p'
        },
        {
          id: 3,
          text: 'Чтобы определить, является ли форма валидной, в классе `FormGroup` предусмотрено свойство `valid`. Его можно использовать для динамической привязки атрибутов.',
          type: 'p'
        }
      ],
      exampleTask: [
        {
          id: 0,
          fileName: 'app.ts',
          content: `
import {Component} from '@angular/core';
import {FormGroup, FormControl, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-root',
  template: \`
    <form [formGroup]="profileForm" (ngSubmit)="handleSubmit()">
      <input type="text" formControlName="name" name="name" />
      <input type="email" formControlName="email" name="email" />
      <!-- Свойство profileForm.valid возвращает true, только когда все поля прошли проверку;
           пока форма невалидна (!profileForm.valid), кнопка отправки заблокирована -->
      <button type="submit" [disabled]="!profileForm.valid">Submit</button>
    </form>
  \`,
  imports: [ReactiveFormsModule],
})
export class App {
    profileForm = new FormGroup({
        // Передаём Validators.required вторым аргументом, чтобы сделать поле обязательным
        name: new FormControl('', Validators.required),
        // Несколько валидаторов объединяем в массив: поле должно быть заполнено и соответствовать формату email
        email: new FormControl('', [Validators.required, Validators.email]),
    });

    handleSubmit() {
        alert(
            this.profileForm.value.name + ' | ' + this.profileForm.value.email
        );
    }
}`
        }
      ],
      htmlTask: Task17
    },

    {
      id: 18,
      categoryId: 7,
      title: 'Создание инъектируемого сервиса',
      describtion: [
        {
          id: 0,
          text: 'Внедрение зависимостей (Dependency Injection, DI) в Angular — одна из самых мощных возможностей этого фреймворка. По сути, это механизм, позволяющий Angular предоставлять ресурсы, необходимые вашему приложению во время его выполнения. Зависимостью может быть сервис или любой другой ресурс.',
          type: 'p'
        },
        {
          id: 1,
          text: 'Сервисы часто используются для взаимодействия с данными и API. Чтобы сделать сервис пригодным для повторного использования, следует сосредоточить в нем логику и предоставлять к ней доступ в тех частях приложения, где это необходимо.',
          type: 'p'
        },
        {
          id: 2,
          text: 'Чтобы класс мог быть внедрен через систему DI, используйте декоратор `@Service`.',
          type: 'p'
        },
        {
          id: 3,
          text: 'Декоратор `@Service` помечает класс как сервис и сообщает системе DI, что он доступен в любой части вашего приложения. По умолчанию Angular делает сервис доступным во всем приложении, поэтому дополнительная настройка не требуется.',
          type: 'p'
        },
        {
          id: 4,
          text: 'Примечание: По умолчанию `@Service` регистрирует класс в корневом инжекторе (root injector). Если вы хотите настроить предоставление сервиса вручную — например, ограничить его область видимости конкретным маршрутом или компонентом, — установите параметр `autoProvided: false`.',
          type: 'p'
        },
        {
          id: 5,
          text: 'Создание инъектируемого сервиса — это первый этап работы системы внедрения зависимостей (Dependency Injection, DI) в Angular. Как внедрить сервис в компонент? В Angular предусмотрена удобная функция `inject()`, которую можно использовать в подходящем контексте.',
          type: 'p'
        }
      ],
      exampleTask: [
        {
          id: 0,
          fileName: 'car.service.ts',
          content: `
import {Service} from '@angular/core';

// Декоратор @Service() помечает класс для системы DI
@Service()
export class CarService {
  cars = ['Sunflower GT', 'Flexus Sport', 'Sprout Mach One'];

  getCars(): string[] {
    return this.cars;
  }

  getCar(id: number) {
    return this.cars[id];
  }
}`
        },
        {
          id: 1,
          fileName: 'app.ts',
          content: `
import {Component, inject} from '@angular/core';
import {CarService} from './car.service';

@Component({
  selector: 'app-root',
  template: \`<p>Car Listing: {{ display }}</p>\`,
})
export class App {
  // Функция inject() запрашивает готовый экземпляр CarService у системы DI Angular
  carService = inject(CarService);

  // Вызываем метод внедрённого сервиса
  display = this.carService.getCars().join(' ⭐️ ');
}`
        }
      ],
      htmlTask: Task18
    },

    {
      id: 19,
      categoryId: 7,
      title: 'Пайпы (Pipes)',
      describtion: [
        {
          id: 0,
          text: 'Пайпы (pipes) — это функции, предназначенные для преобразования данных в шаблонах. Как правило, пайпы являются «чистыми» функциями, которые не вызывают побочных эффектов. В Angular предусмотрен ряд полезных встроенных пайпов, которые можно импортировать и использовать в своих компонентах. Также можно создавать собственные пайпы.',
          type: 'p'
        },
        {
          id: 1,
          text: 'Чтобы использовать пайп в шаблоне, добавьте его в выражение интерполяции.',
          type: 'p'
        },
        {
          id: 2,
          text: 'Возможности использования пайпов (pipes) можно расширить за счет их настройки. Пайпы настраиваются путем передачи им параметров.',
          type: 'p'
        },
        {
          id: 3,
          text: 'Чтобы передать параметры в пайп, используйте синтаксис с двоеточием (`:`), за которым следует значение параметра.',
          type: 'p'
        },
        {
          id: 4,
          text: 'Существует множество других встроенных пайпов, которые можно использовать в своих приложениях. Их список можно найти в документации Angular: https://angular.dev/guide/templates/pipes.',
          type: 'p'
        }
      ],
      exampleTask: [
        {
          id: 0,
          fileName: 'App.ts',
          content: `
import {Component} from '@angular/core';
import {UpperCasePipe, LowerCasePipe, DecimalPipe, DatePipe, CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-root',
  template: \` 
  <ul>
        <!-- Базовое применение пайпа через вертикальную черту (|) -->
        <li>Сообщение с "uppercase": {{ message1 | uppercase }}</li>
        <li>Сообщение с "lowercase": {{ message2 | lowercase }}</li>
        <!-- Передача параметров в пайп через двоеточие (:) для настройки формата вывода -->
        <li>Число с "decimal": {{ num | number}}</li>
        <li>Дата с "date": {{ birthday | date: 'medium' }}</li>
        <li>Валюта с "currency": {{ cost | currency }}</li>
    </ul>\`,
  imports: [UpperCasePipe, LowerCasePipe, DecimalPipe, DatePipe, CurrencyPipe],
})
export class App {
  message1 = "be louder";
  message2 = "DON'T SCREAM AT ME";
  num = 103.1234;
  birthday = new Date(2023, 3, 2);
  cost = 4560.34;
}

`
        }
      ],
      htmlTask: Task19
    },

    {
      id: 20,
      categoryId: 7,
      title: 'Создание пользовательского пайпа (pipe)',
      describtion: [
        {
          id: 0,
          text: 'В Angular можно создавать пользовательские пайпы (pipes) для решения задач по преобразованию данных.\n\tПайп представляет собой класс TypeScript с декоратором @Pipe. Логика преобразования размещается внутри функции transform.',
          type: 'p'
        }
      ],
      exampleTask: [
        {
          id: 0,
          fileName: 'reverse.pipe.ts',
          content: `
import {Pipe, PipeTransform} from '@angular/core';

// Декоратор @Pipe помечает класс как пайп;
// свойство name задаёт имя ('reverse'), по которому его можно вызывать в шаблоне через |
@Pipe({
  name: 'reverse'
})
// Реализуем интерфейс PipeTransform, который обязывает определить метод transform()
export class ReversePipe implements PipeTransform {
  transform(value: string): string {
    let reverse = '';
    for (let i = value.length - 1; i >= 0; i--) {
      reverse += value[i];
    }
    return reverse;
  }
}`
        },
        {
          id: 1,
          fileName: 'app.ts',
          content: `
import {Component} from '@angular/core';
import {ReversePipe} from './reverse.pipe';

@Component({
  selector: 'app-root',
  template: \` Reverse Pipe: {{ word |  reverse }} \`,
  imports: [ReversePipe],
})
export class App {
  word = 'You are a champion';
}`
        }
      ],
      htmlTask: Task20
    }

  ];

  getCategories(): Category[] {
    return this.categories;
  }

  getCategory(id: number): Category {
    const item : Signal<Category> = computed(() => 
      this.categories.find(category => category.id === Number(id))!
    );
    return item();
  }

  getGuides(): Guide[] {
    return this.guides;
  }

  getGuide(id: number): Guide {
      const item : Signal<Guide> = computed(() => 
      this.guides.find(guide => guide.id === Number(id))!
    );
    return item();
  }

}


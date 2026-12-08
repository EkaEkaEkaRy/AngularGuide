import { Task0 } from '../components/tasks/task0';
import { Task1 } from '../components/tasks/task1';
import { Task10 } from '../components/tasks/task10';
import { Task11 } from '../components/tasks/task11';
import { Task12 } from '../components/tasks/task12';
import { Task2 } from '../components/tasks/task2';
import { Task3 } from '../components/tasks/task3';
import { Task4 } from '../components/tasks/task4';
import { Task5 } from '../components/tasks/task5';
import { Task6 } from '../components/tasks/task6';
import { Task7 } from '../components/tasks/task7';
import { Task8 } from '../components/tasks/task8';
import { Task9 } from '../components/tasks/task9';
import {Guide} from '../models/guide'

export const guides: Guide[] = [
    {
        id: 0,
        title: 'Анатомия компонента',
        describtion: '\tКомпонент — это базовый строительный блок приложения Angular. Он объединяет TypeScript-класс, HTML-шаблон и CSS-стили. Декоратор @Component задает selector — имя HTML-тега, по которому компонент встраивается на страницу. В Angular можно использовать все возможности CSS и HTML, поддерживаемые браузером. При желании шаблоны и стили можно хранить в отдельных файлах.',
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
        title: 'Обновление компонента и интерполяция',
        describtion: '\tВ Angular логика и поведение компонента определяются в его классе TypeScript. Чтобы использовать свойство класса в шаблоне, необходимо применить синтаксис {{ }}. Это пример интерполяции, являющийся частью синтаксиса шаблонов Angular. Он позволяет делать гораздо больше, чем просто вставлять динамический текст в шаблон: с его помощью можно также вызывать функции, записывать выражения и многое другое.',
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
        title: 'Композиция компонентов',
        describtion: '\tСложный интерфейс разбивается на маленькие независимые компоненты, которые вкладываются друг в друга. Чтобы использовать дочерний компонент внутри родительского, его класс нужно добавить в массив imports декоратора @Component, а в шаблоне прописать его тег.',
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
        title: 'Управление потоком в компонентах: @if',
        describtion: '\tДля реализации условного отображения элементов в шаблонах Angular использует синтаксис `@if`. Также в Angular поддерживается встроенный синтаксис шаблонов для определения альтернативного варианта (else) с помощью конструкции @else.',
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
        title: 'Управление потоком в компонентах: @for',
        describtion: '\tПри создании веб-приложений часто возникает необходимость повторить определённый фрагмент кода заданное количество раз — например, если у вас есть массив имён, может потребоваться вывести каждое имя внутри тега `<p>`. Для повторения элементов в шаблоне используется синтаксическая конструкция `@for`.',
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
        title: 'Управление потоком в компонентах: @switch',
        describtion: '\tКогда необходимо выбрать один из множества вариантов отображения в зависимости от конкретного значения выражения, в шаблонах Angular используется синтаксис `@switch`. Внутри него определяются ветки `@case` для каждого возможного значения и необязательный блок `@default`, который сработает, если ни одно из условий не подошло.',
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
        htmlTask: Task5,
    },

    {
        id: 6,
        title: 'Привязка свойств',
        describtion: '\tПривязка свойств (property binding) в Angular позволяет задавать значения для свойств HTML-элементов, компонентов Angular и других объектов. Используйте привязку свойств для динамического присвоения значений свойствам и атрибутам. С её помощью можно, например, управлять состоянием кнопок, программно задавать пути к изображениям или передавать данные между компонентами. Чтобы выполнить привязку к атрибуту элемента, заключите имя атрибута в квадратные скобки.',
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-root',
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
        title: 'Обработка событий',
        describtion: '\tОбработка событий позволяет создавать интерактивные функции в веб-приложениях. Как разработчик, вы получаете возможность реагировать на действия пользователя — например, на нажатия кнопок, отправку форм и многое другое. В Angular для привязки к событиям используется синтаксис с круглыми скобками `()`. Чтобы привязаться к событию на определенном элементе, заключите название этого события в круглые скобки и укажите обработчик события.',
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-root',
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
        title: 'Входные свойства компонента (input properties)',
        describtion: '\tИногда при разработке приложений возникает необходимость передать данные в компонент. Эти данные могут использоваться для настройки компонента или, например, для передачи информации от родительского компонента дочернему. В Angular для этого существует понятие «input» (входной параметр). Это аналогично концепции «props» в других фреймворках. Чтобы создать входной параметр, используйте функцию `input()`. Когда потребуется передать значение через такой параметр, это можно сделать в шаблонах, воспользовавшись синтаксисом атрибутов.',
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
  template: \` <app-user name="Y/N"/>\`,
})
export class App {
    name = input<string>();
}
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
class User {
    name = input<string>();
}`
          }
        ],
        htmlTask: Task8,
    },

    {
        id: 9,
        title: 'Выходные события компонента (output properties)',
        describtion: '\tПри работе с компонентами может возникнуть необходимость уведомить другие компоненты о том, что произошло какое-либо событие. Например, пользователь нажал на кнопку, в список был добавлен или из него удален элемент, либо произошло другое важное обновление. В таких случаях компонентам требуется взаимодействовать с родительскими компонентами. В Angular для реализации этого механизма используется функция `output()`. Чтобы создать канал связи от дочернего компонента к родительскому, нужно с помощью функции `output()` инициализировать свойство класса. \n\tДля запуска событий вызывается метод `emit()`. Этот метод генерирует событие того типа, который был задан при определении `output()`.',
        exampleTask: [
          {
            id: 0,
            fileName: 'app.ts',
            content: `
import { Component } from '@angular/core';
import {User} from './user';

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

  addItem(item: string) {
    this.items.push(item);
  }
}
`
          },
          {
            id: 1,
            fileName: 'user.ts',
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
class Child {
    addItemEvent = output<string>();

    addItem() {
      this.addItemEvent.emit('🐢');
    }
}`
          }
        ],
        htmlTask: Task9,
    },

    {
        id: 10,
        title: 'Отложенные представления (Deferrable Views)',
        describtion: '\tПри разработке приложений часто возникает необходимость использовать множество компонентов, однако некоторые из них не обязательно загружать сразу. Например, это могут быть компоненты, расположенные за пределами видимой области экрана, или «тяжелые» элементы, с которыми пользователь начинает взаимодействовать лишь спустя некоторое время. В таких случаях можно отложить их загрузку с помощью механизма «отложенных представлений» (deferrable views). \n\tПо умолчанию блок `@defer` загружает компонент (в данном примере — `comments`), когда браузер переходит в состояние покоя. \n\tВ блоке `@placeholder` размещается HTML-код, который отображается до начала отложенной загрузки. Содержимое блоков `@placeholder` загружается сразу. \n\tБлок `@loading` предназначен для HTML-кода, который отображается в процессе загрузки контента — когда она уже началась, но еще не завершилась. Содержимое блока `@loading` также загружается немедленно. \n\tДля секций `@placeholder` и `@loading` предусмотрены дополнительные параметры, помогающие избежать «мерцания» интерфейса в тех случаях, когда загрузка происходит очень быстро: для `@placeholder` доступен параметр `minimum`, а для `@loading` — параметры `minimum` и `after`. \n\tДля откладываемых представлений существует ряд условий запуска (триггеров). Так, можно добавить триггер `viewport` (область просмотра) — в этом случае контент начнет загружаться, как только попадет в поле зрения пользователя. Триггер `viewport` лучше всего подходит для контента, расположенного достаточно далеко вниз по странице — так, что до него нужно прокрутить экран. \n\tВозможности этого механизма гораздо шире: доступны различные типы триггеров, предварительная загрузка, а также блоки `@error` для обработки ошибок.',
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
        title: 'Оптимизация изображений',
        describtion: '\tИзображения — важная часть многих приложений, и они часто становятся причиной проблем с производительностью. Оптимизация изображений может быть непростой задачей, но Angular берет большую ее часть на себя благодаря директиве `NgOptimizedImage`. \n\tЧтобы активировать эту директиву, замените атрибут `src` на `ngSrc`. Это касается как статических источников изображений (`src`), так и динамических (`[src]`). Обратите внимание: в примере кода для каждого изображения указаны атрибуты `width` и `height`. Чтобы избежать сдвигов верстки, директива `NgOptimizedImage` требует наличия обоих атрибутов размера. Если вы не можете или не хотите задавать фиксированные ширину и высоту, воспользуйтесь атрибутом `fill` — в этом случае изображение будет вести себя как «фоновое» и заполнит собой родительский элемент. Чтобы такое изображение отображалось корректно, для родительского элемента необходимо задать свойство `position` со значением `relative`, `fixed` или `absolute`. \n\tОдна из важнейших мер для ускорения загрузки — расстановка приоритетов: в первую очередь следует обрабатывать изображения, которые могут оказаться «LCP-элементом» (Largest Contentful Paint) — то есть самым крупным графическим объектом, отображаемым на экране при загрузке страницы. Чтобы сократить время загрузки, добавьте атрибут `priority` к главному изображению или к любым другим элементам, которые могут быть LCP-элементами. \n\t`NgOptimizedImage` позволяет настроить загрузчик изображений (image loader) — механизм, который объясняет директиве, как формировать URL-адреса для ваших изображений. Использование загрузчика дает возможность указывать для изображений короткие относительные пути.',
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
      title: 'Маршрутизация',
      describtion: '\tДля большинства приложений рано или поздно наступает момент, когда одной страницы становится недостаточно. В такой ситуации маршрутизация начинает играть важную роль в обеспечении качественного пользовательского опыта.\n\tЧтобы определить маршрут, добавьте объект маршрута в массив `routes` в файле `app.routes.ts`. Этот объект должен содержать:\n\t\t- путь маршрута (который по умолчанию отсчитывается от корневого пути, то есть `/`);\n\t\t- компонент, который должен отображаться при переходе по этому маршруту.\n\tПомимо настройки самих маршрутов, Angular Router позволяет задавать заголовок страницы при переходе пользователя — для этого в определение каждого маршрута нужно добавить свойство `title`.\n\tДиректива routerLink заменяет обычный HTML-атрибут href на ссылках. Она перехватывает клик и меняет URL мгновенно средствами Angular, не перезагружая всю страницу и не теряя состояние приложения.',
      exampleTask: [
        {
          id: 0,
          fileName: 'app.routes.ts',
          content: `
import {Routes} from '@angular/router';
import {Home} from './home';
import {User} from './user';

export const routes: Routes = [
  {
    path: '',
    title: 'App Home Page',
    component: Home,
  },
  {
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
      <a routerLink="/">Home</a>
      |
      <a routerLink="/user">User</a>
    </nav>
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
    }

];
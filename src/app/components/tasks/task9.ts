import { Component, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-child',
  styles: `
    .btn {
      padding: 5px;
    }
  `,
  template: ` <button class="btn" (click)="addItem()">Add Item</button> `,
})
class Child {
    addItemEvent = output<string>();

    addItem() {
      this.addItemEvent.emit('🐢');
    }
}


@Component({
  imports: [Child],
  selector: 'app-task9',
  template: `
    <app-child (addItemEvent)="addItem($event)"/>
    <p>🐢 all the way down {{ items.length }}</p>
    @for (item of items; track $index) {
      {{item}}
    }
  `,
})
export class Task9 {
    items = new Array();

  addItem(item: string) {
    this.items.push(item);
  }
}

import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'comments',
  template: `
    <ul>
      <li>Building for the web is fantastic!</li>
      <li>The new template syntax is great</li>
      <li>I agree with the other comments!</li>
    </ul>
  `,
})
class Comments {}


@Component({
  imports: [Comments],
  selector: 'app-task10',
  template: `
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
  `,
})
export class Task10 {
}

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'parseImg',
  standalone: true
})
export class ParseImgPipe implements PipeTransform {
  transform(value: string): [string, string] {
    try {
      const parsed = JSON.parse(value);
      return [parsed[0] ?? '', parsed[1] ?? ''];
    } catch {
      return ['', ''];
    }
  }
}

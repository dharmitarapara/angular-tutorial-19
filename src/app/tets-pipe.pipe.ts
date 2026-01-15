import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tetsPipe'
})
export class TetsPipePipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}

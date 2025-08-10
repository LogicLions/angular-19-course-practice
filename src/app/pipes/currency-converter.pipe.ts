import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyConverter'
})
export class CurrencyConverterPipe implements PipeTransform {

  transform(value: number, ...args: number[]): unknown {

    if(args.length > 0)
      {
        let [multiplier] = args;
        return value * multiplier;
      }
    return value*85; // dollar coversion by default
  }

}

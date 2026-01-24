import { CommonModule } from '@angular/common';
import { Component, Pipe } from '@angular/core';
import { CurrencyConvertorPipe } from '../pipe/currency-convertor.pipe';

@Component({
  selector: 'app-pipes-demo',
  imports: [CommonModule, CurrencyConvertorPipe],
  templateUrl: './pipes-demo.component.html',
  styleUrl: './pipes-demo.component.css'
})
export class PipesDemoComponent {
  //Pipes
  title = 'welcome';
  name =  "DHARMI";
  today = new Date();
  amount = 10;

  //custom-pipes
  amountc = 100;
}

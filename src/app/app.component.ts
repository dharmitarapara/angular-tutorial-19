import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ProfileComponent } from './profile/profile.component';
import { DivComponent } from './div/div.component';
import { CounterComponent } from './counter/counter.component';
import { ImportantEventComponent } from './important-event/important-event.component';
import { IfElseComponent } from './if-else/if-else.component';
import { ForLoopComponent } from './for-loop/for-loop.component';
import { GeneralComponent } from './general/general.component';
import { SignalsComponent } from './signals/signals.component';
import { HeaderComponent } from './header/header.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent /*, GeneralComponent DivComponent*/ ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
 
}

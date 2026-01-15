import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ProfileComponent } from './profile/profile.component';
import { ForLoopComponent } from './for-loop/for-loop.component';
import { CounterComponent } from './counter/counter.component';
import { IfElseComponent } from './if-else/if-else.component';
import { SignalsComponent } from './signals/signals.component';
import { ImportantEventComponent } from './important-event/important-event.component';
import { GeneralComponent} from './general/general.component'
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { HomeComponent } from './home/home.component';

export const routes: Routes = [
    {path:'login', component:LoginComponent},
    {path:'profile', component:ProfileComponent, data:{thirdName: 'Dharmi!!!!'}},
    {path:'counter', component:CounterComponent},
    {path:'forloop', component:ForLoopComponent},
    {path:'if-else', component:IfElseComponent},
    {path:'signals', component:SignalsComponent},
    {path:'important-event', component:ImportantEventComponent},
    {path:'general', component:GeneralComponent},
    {path:'', component:HomeComponent},
    {path:'**', component:PageNotFoundComponent}
];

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
import { UserComponent } from './user/user.component';
import { ReactiveFormsComponent } from './reactive-forms/reactive-forms.component';
import { TemplateDrivenFormsComponent } from './template-driven-forms/template-driven-forms.component';
import { ParentComponent } from './parent/parent.component';
import { Parent2Component } from './parent2/parent2.component';
import { PipesDemoComponent } from './pipes-demo/pipes-demo.component';
import { ServicesDemoComponent } from './services-demo/services-demo.component';
import { ApisDemoComponent } from './apis-demo/apis-demo.component';

export const routes: Routes = [
    {path:'login', component:LoginComponent},
    {path:'profile', component:ProfileComponent, data:{thirdName: 'Dharmi!!!!'}},
    {path:'general', component:GeneralComponent},
    {path:'reactive-forms', component:ReactiveFormsComponent},
    {path:'template-driven-forms', component:TemplateDrivenFormsComponent},
    {path:'user/:id/:name', component:UserComponent},
    {path:'counter', component:CounterComponent},
    {path:'forloop', component:ForLoopComponent},
    {path:'if-else', component:IfElseComponent},
    {path:'signals', component:SignalsComponent},
    {path:'important-event', component:ImportantEventComponent},
    {path:'parent-to-child', component:ParentComponent},
    {path:'child-to-parent', component:Parent2Component},
    {path:'pipes-demo', component:PipesDemoComponent},
    {path:'services-demo', component:ServicesDemoComponent},
    {path:'apis-demo', component:ApisDemoComponent},
    // Route Lazy Loading
    {path:'admin', loadComponent:()=> import('./admin/admin.component').then((c) => c.AdminComponent)},
    
    {path:'', component:HomeComponent},
    {path:'**', component:PageNotFoundComponent}
];

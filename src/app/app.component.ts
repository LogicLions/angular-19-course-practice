import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginComponent } from "./login/login.component";
import { ProfileComponent } from './profile/profile.component';
import { CounterComponent } from './counter/counter.component';
import { EventsComponent } from './events/events.component';
import { IfElseComponent } from './if-else/if-else.component';
import { SwitchCaseComponent } from './switch-case/switch-case.component';
import { ForLoopComponent } from './for-loop/for-loop.component';
import { SignalsComponent } from './signals/signals.component';
import { EffectsComponent } from './effects/effects.component';
import { ContextualVariablesComponent } from './contextual-variables/contextual-variables.component';
import { TwoWayBindComponent } from './two-way-bind/two-way-bind.component';
import { TaskListComponent } from './task-list/task-list.component';
import { DynamicStyleComponent } from './dynamic-style/dynamic-style.component';
import { DirectivesComponent } from './directives/directives.component';
import { RouterHeaderComponent } from './routing/route-header.component';
import { RouteAboutComponent } from './route-about/route-about.component';
import { RouteLoginComponent } from './route-login/route-login.component';
import { RouteContactComponent } from './route-contact/route-contact.component';
import { RoutePageNotFoundComponent } from './route-page-not-found/route-page-not-found.component';
import { RouteProfileComponent } from './route-profile/route-profile.component';
import { RouteHomeComponent } from './route-home/route-home.component';
import { RouteUserComponent } from './route-user/route-user.component';
import { ReactiveFormsComponent } from './reactive-forms/reactive-forms.component';
import { TemplateDrivenFormComponent } from './template-driven-form/template-driven-form.component';
import { ParentComponent } from './data-transfer/child-parent/parent/parent.component';
import { ChildComponent } from './data-transfer/child-parent/child/child.component';
import { PipesComponent } from './pipes/pipes.component';
import { UserComponent } from './life-cycle-hooks/user/user.component';
import { ShoppingCartComponent } from './services/shopping-cart/shopping-cart.component';
import { SuperheroComponent } from './life-cycle-hooks/superhero/superhero.component';
import { DetectiveComicsComponent } from './json-server/detective-comics/detective-comics.component';
import { HomeLazyComponent } from "./lazy-loading/home/home.component";

@Component({
  selector: 'app-root',
  imports: [
    // LoginComponent, 
    // ProfileComponent, 
    // CounterComponent, 
    // EventsComponent, 
    // IfElseComponent, 
    // SwitchCaseComponent, 
    // ForLoopComponent,
    // SignalsComponent,
    // EffectsComponent,
    // ContextualVariablesComponent,
    // TwoWayBindComponent,
    // TaskListComponent,
    // DynamicStyleComponent,
    // DirectivesComponent,
    //// Routing
    // RouterHeaderComponent,
    // RouteHomeComponent,
    // RouteAboutComponent,
    // RouteContactComponent,
    // RouteLoginComponent,
    // RoutePageNotFoundComponent,
    // RouteProfileComponent,
    // RouteUserComponent
    //ReactiveFormsComponent
    //TemplateDrivenFormComponent
    // ParentComponent,
    // ChildComponent
    //PipesComponent
    //// life cycle hooks
    // UserComponent 
    //// services
    //ShoppingCartComponent
    ////Json Server and services
    DetectiveComicsComponent,
    // HomeLazyComponent // for lazy loading
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  amt:number = 100;
}

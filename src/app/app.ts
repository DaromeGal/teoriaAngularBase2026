import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLink } from '@angular/router';
import { Ejemplo0 } from './components/ejemplo0/ejemplo0';
import { Ejemplo1 } from "./components/ejemplo1/ejemplo1";
import { Ejemplo2 } from './components/ejemplo2/ejemplo2';
import { Ejemplo3 } from './components/ejemplo3/ejemplo3';
import { Ejemplo3b } from './components/ejemplo3b/ejemplo3b';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Ejemplo0, Ejemplo1,Ejemplo2,Ejemplo3,Ejemplo3b, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('teoriaAngularBase2026');
}

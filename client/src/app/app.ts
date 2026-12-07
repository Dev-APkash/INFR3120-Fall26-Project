import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

// The root component: the header, the current page (router-outlet) and the footer
@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {}

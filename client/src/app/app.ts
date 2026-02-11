import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Post} from './components/post/post';
import {User} from './components/user/user';
import {Country} from './components/country/country';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Post,User,Country],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('client');
}

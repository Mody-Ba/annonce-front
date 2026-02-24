import { Component } from '@angular/core';
import { PostList } from "../post-list/post-list";

@Component({
  selector: 'app-main-page',
  imports: [PostList],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {

}

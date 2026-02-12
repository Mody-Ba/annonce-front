import { Routes } from '@angular/router';
import {DetailPost} from './components/detail-post/detail-post';
import {PostComponent} from './components/post/post';


export const routes: Routes = [
  { path: '', component: PostComponent },
  { path: 'details/:idx', component: DetailPost}];


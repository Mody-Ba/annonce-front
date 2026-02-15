import { Routes } from '@angular/router';
import {DetailPost} from './components/detail-post/detail-post';
import {PostComponent} from './components/post/post';
import {EditPost} from './components/edit-post/edit-post';
import {authGuard} from './guards/auth-guard';


export const routes: Routes = [
  { path: '', component: PostComponent },
  { path: 'details/:idx', component: DetailPost},
{ path: 'editPost/:idx', component: EditPost,canActivate:[authGuard]}
];




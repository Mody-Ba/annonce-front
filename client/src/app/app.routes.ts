import { Routes } from '@angular/router';
import {DetailPost} from './components/detail-post/detail-post';
import {PostComponent} from './components/post/post';
import {EditPost} from './components/edit-post/edit-post';
import {authGuard} from './guards/auth-guard';
import { MainLayout } from './components/main-layout/main-layout';
import { UserDataLayout } from './components/user-data-layout/user-data-layout';


export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', component: PostComponent },
      { path: 'users/:idx', component: UserDataLayout, children: [
        { path: '', component: PostComponent },
      ]},
      { path: 'editPost/:idx', component: EditPost,canActivate:[authGuard]}
    ]
  }
];




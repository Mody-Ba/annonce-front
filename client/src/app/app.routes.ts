import { Routes } from '@angular/router';
import { UserPostComponent } from './components/user-post/user-post';
import { EditPost } from './components/edit-post/edit-post';
import { authGuard } from './guards/auth.guard';
import { MainLayout } from './components/main-layout/main-layout';
import { UserDataLayout } from './components/user-data-layout/user-data-layout';
import { Login } from './components/login/login';
import { SignIn } from './components/sign-in/sign-in';
import { MainPage } from './components/main-page/main-page';
import { DetailPost } from './components/detail-post/detail-post';
import { UserProfileComponent } from './components/user-profile/user-profile';
import { MessageComponent } from "./components/message/message";
import { CreatePost } from './components/create-post/create-post';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', component: MainPage },
      { path: 'post/:idx', component: DetailPost },
      { 
        path: 'users/:idx',
        component: UserDataLayout,
        canActivate: [authGuard],
        children: [
          { path: '', component: UserPostComponent },
          { path: 'profile', component: UserProfileComponent },
          { path: 'messages', component: MessageComponent },
          { path: 'createPost', component: CreatePost }
        ]
      },
      { path: 'editPost/:idx', component: EditPost,canActivate:[authGuard]},
      { path: 'login', component: Login },
      { path: 'sign-in', component: SignIn },

    ]
  }
];




import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Support } from './support/support';
import { Employee } from './employee/employee';
import { Login } from './login/login';
import { Register } from './register/register';
import { Profile } from './profile/profile';
import { ChangePassword } from './change-password/change-password';
import { Jwtactiveguardservice } from './services/jwtactiveguardservice';
import { Jwtroleguardservice } from './services/jwtroleguardservice';

export const routes: Routes = [
    {path:"home", component:Home},
    {path:"about", component:About, canActivate:[Jwtactiveguardservice, Jwtroleguardservice], data:{ roles:['Admin'] }},
    {path:"contact",component:Contact, canActivate:[Jwtactiveguardservice, Jwtroleguardservice], data:{ roles:['Admin'] }},
    {path:"support",component:Support,canActivate:[Jwtactiveguardservice, Jwtroleguardservice], data:{ roles:['Admin'] }},
    {path:"employee",component:Employee,canActivate:[Jwtactiveguardservice, Jwtroleguardservice], data:{ roles:['Admin', 'Employee'] }},
    {path:"login",component:Login},
    {path:"",redirectTo:"home",pathMatch:"full"},
    {path: "register", component: Register, canActivate:[Jwtroleguardservice], data:{ roles:['Admin'], allowAnonymous:true }},
    { path: "profile", component: Profile, canActivate:[Jwtactiveguardservice, Jwtroleguardservice], data:{ roles:['Admin', 'Employee'] } },
    { path: 'change-password', component: ChangePassword, canActivate:[Jwtactiveguardservice, Jwtroleguardservice], data:{ roles:['Admin', 'Employee'] } }
];

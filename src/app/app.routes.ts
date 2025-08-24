import { Routes } from '@angular/router';
import { StudentList } from './student/student-list/student-list';
import { StudentRegistration } from './student/student-registration/student-registration';

export const routes: Routes = [
    {
        path: '',
        component: StudentList,
        //loadComponent: () =­> import('').then(m => m.StudentList)
    },
    {
        path: 'student/list',
        component: StudentList,
        //loadComponent: () =­> import('').then(m => m.StudentList)
    },
    {
        path: 'student/registration',
        component: StudentRegistration
    },
    {
        path: 'test',
        component: StudentRegistration
    }
];

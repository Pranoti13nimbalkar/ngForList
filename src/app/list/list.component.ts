import { Component } from "@angular/core";



@Component({
    selector:'app-list',
    templateUrl:'./list.component.html',
    styleUrls:['./list.component.scss']

})

export class ListComponent{
skills = ['HTML', 'CSS', 'Angular', 'Node'];
cities = ['Pune', 'Mumbai', 'Delhi', 'Bangalore'];
courses = ['Angular', 'React', 'Java', 'Python'];
hobbies = ['Reading', 'Music', 'Travel', 'Coding'];
users = [
  { id: 1, name: 'Amit' },
  { id: 2, name: 'Neha' },
  { id: 3, name: 'Rahul' }
];
employees = [
  { id: 1, empName: 'Aakash', dept: 'IT' },
  { id: 2, empName: 'Sheetal', dept: 'HR' }
];
orders = [
  { orderId: 101, status: 'Delivered' },
  { orderId: 102, status: 'Pending' }
];
colors = ['Red', 'Blue', 'Green', 'Yellow'];
degrees = ['BE', 'BSc', 'BCA', 'MCA'];
countries = ['India', 'USA', 'UK', 'Canada'];



}
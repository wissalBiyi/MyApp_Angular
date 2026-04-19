import { Component, signal } from '@angular/core';
import { RouterOutlet,RouterLink} from '@angular/router';
import { NgFor } from '@angular/common';
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports:[
    RouterOutlet,
    RouterLink,
    NgFor
    ],
  standalone :true
})
export class App {
  email : string="sola@gmail.com";
}

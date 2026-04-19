import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,           // C'est mieux de le mettre en haut pour la lisibilité
  templateUrl: './products.html',
  styleUrl: './products.css',
  imports: [NgFor]            // Garde uniquement cette ligne (supprime l'autre imports: [])
})
export class Products {
  products = [
    {id : 1, name : "Computer", price : 2300, selected : true},
    {id : 2, name : "Printer", price : 1200, selected : false},
    {id : 3, name : "Smart Phone", price : 1100, selected : true}
  ];
}

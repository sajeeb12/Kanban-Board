import { Component } from '@angular/core';
import { Card } from "../card/card";

@Component({
  selector: 'app-list',
  imports: [Card],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List {
  iterators = [1,2,3]
}

import { Component } from '@angular/core';
import { Board } from "../../../features/pages/board/board";

@Component({
  selector: 'app-layout',
  imports: [Board],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {

}

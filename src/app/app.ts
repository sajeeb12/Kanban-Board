import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Board } from "./features/pages/board/board";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('kanban-board');
}

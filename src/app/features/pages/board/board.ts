import { Component, inject, signal } from '@angular/core';
import { BoardService } from '../../services/board.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { JsonPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-board',
  imports: [JsonPipe, RouterLink],
  templateUrl: './board.html',
  styleUrl: './board.css'
})
export class Board {
  private boardService = inject(BoardService);
  boards = toSignal(this.boardService.getBoards(), {initialValue: []})
}

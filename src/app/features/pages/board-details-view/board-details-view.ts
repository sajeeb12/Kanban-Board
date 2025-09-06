import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { BoardService } from '../../services/board.service';
import { List } from "../../components/list/list";

@Component({
  selector: 'app-board-details-view',
  imports: [List],
  templateUrl: './board-details-view.html',
  styleUrl: './board-details-view.css'
})
export class BoardDetailsView {
  private boardSerivce = inject(BoardService)
  private route = inject(ActivatedRoute)
  boardId = signal<string>(this.route.snapshot.params['id'])

  boardsLists = toSignal(this.boardSerivce.getBoardList(this.boardId()), 
    {initialValue:[]}
  )
  allBoards = toSignal(this.boardSerivce.getBoards(),{initialValue:[]})
  mainBoards = computed(() =>this.allBoards().find(board => board.id === this.boardId()))
  constructor(){
    console.log("new ",this.boardId())
  }

}

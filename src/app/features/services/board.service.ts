import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Board, List } from "../models/kanban.model";
import { Observable, shareReplay } from "rxjs";

@Injectable({
    providedIn:"root"
})

export class BoardService{

    private http = inject(HttpClient)
    private boardApiUrl = "http://localhost:3000/boards"
    private boardsListApiUrl ="http://localhost:3000/lists"

    private boardItems$: Observable <Board[]> | null = null
    private boardListCache = new Map<string, Observable <List[]>>()

    getBoards():Observable<Board[]>{
        if(!this.boardItems$){
            return this.boardItems$ = this.http.get<Board[]>(this.boardApiUrl)
            .pipe(shareReplay(1))
        }
        return this.boardItems$;
    }

    getBoardList(boardId:string):Observable<List[]>{
        if(!this.boardListCache.has(boardId)){
            const boarsList$ = this.http.get<List[]>(`${this.boardsListApiUrl}?boardId=${boardId}`)
                .pipe(shareReplay(1));
            this.boardListCache.set(boardId,boarsList$)
        }
        return this.boardListCache.get(boardId)!;
    }
}
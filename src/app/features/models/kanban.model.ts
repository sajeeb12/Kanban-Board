export type Status =  'todo' | 'in-progress' | 'done'

export interface Card{
    id:string;
    title:string;
    description:string;
    status:Status;
    listId:string;
}

export interface List {
    id:string;
    title:string;
    boardId:string;
    cards:Card[];
}

export interface Board{
    id:string;
    title:string;
    lists?:List[]
}

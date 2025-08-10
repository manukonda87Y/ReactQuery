export interface Pagging{
    pageNumber: number;
    pageSize: number;
}

export interface InfiniteQuery {
    pageSize :number
}

export interface ToDo {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}
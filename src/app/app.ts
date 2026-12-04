import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

/**types */
type Id = string | number;
type TaskPriority = 'low' | 'medium' | 'important';

interface Board {
  id: Id;
  title: string;
  columns: BoardColumn[];
  createdAt: string;
}

interface BoardColumn {
  id: Id;
  title: string;
  order: number;
  tasks: Task[];
}

interface Task {
  id: Id;
  columnId: Id;
  title: string;
  priority: TaskPriority;
  assignee?: Id;
}

interface TaskDetails extends Task {
  description?: string;
  comments: TaskComment[];
  updatedAt: string;
}

interface TaskComment {
  id: Id;
  body: string;
  createdAt: string;
}

/**Mock data */
const mockTasksArray: Task[] = [
  { id: 't1', columnId: 'c1', title: 'model danych + mock data;', priority: 'medium' },
  {
    id: 't2',
    columnId: 'c1',
    title: 'szkielet widoku wyÅ›wietlajÄ…cy mock data;',
    priority: 'low',
  },
  {
    id: 't3',
    columnId: 'c1',
    title: 'serwis/store z Signals i operacjami CRUD;',
    priority: 'important',
  },
];

const mockColumnsArray: BoardColumn[] = [
  { id: 'c1', title: 'To Do', order: 1, tasks: mockTasksArray },
  { id: 'c2', title: 'In Progress', order: 2, tasks: [] },
  { id: 'c3', title: 'Done', order: 3, tasks: [] },
];

const mockBoard: Board = {
  id: 'board-1',
  title: 'KanBan',
  createdAt: '2026-12-04T18:12:30Z',
  columns: mockColumnsArray,
};

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly company_name = signal('angular-kanban');
  protected mainTitle = signal('My Board');
  protected boardData = signal<Board>(mockBoard);
}

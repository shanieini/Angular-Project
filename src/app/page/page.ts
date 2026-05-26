import { Component, input } from '@angular/core';
import { GenericTableComponent, TableColumn } from '../table/table';

@Component({
  selector: 'app-page',
  imports: [GenericTableComponent],
  templateUrl: './page.html',
  styleUrl: './page.css',
})

export class PageComponent {
  data = input<any[]>([]);
  columns = input<TableColumn[]>([]);
}

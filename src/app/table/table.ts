import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableCellComponent } from '../table-cell/table-cell'

export interface TableColumn {
  key: string;
  label: string;
  type?: 'text' | 'currency' | 'date' | 'boolean' | 'number';
  options?: {
    displayCurrencySymbol?: string;
    displayShortenNumber?: boolean;
  };
}

@Component({
  selector: 'app-generic-table',
  standalone: true,
  imports: [CommonModule, TableCellComponent],
  templateUrl: './table.html',
  styleUrl: './table.css',
})

export class GenericTableComponent {
  data = input<any[]>([]);
  columns = input<TableColumn[]>([]);
}
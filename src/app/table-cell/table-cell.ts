import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-table-cell',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table-cell.html',
  styleUrl: './table-cell.css',
})
export class TableCellComponent {
  value = input<any>(null);
  type = input<'text' | 'currency' | 'date' | 'boolean' | 'number' | undefined>(undefined);
  options = input<{ displayCurrencySymbol?: string; displayShortenNumber?: boolean } | undefined>(undefined);

  shortenNumber(val: number): string {
    if (this.options()?.displayShortenNumber) {
      if (val >= 1000000) return parseFloat((val / 1000000).toFixed(1)) + 'M';
      if (val >= 1000) return parseFloat((val / 1000).toFixed(1)) + 'K';
    }

    return val.toString();
  }

  formatCurrency(val: number): string {
    const symbol = this.options()?.displayCurrencySymbol;

    if (this.options()?.displayShortenNumber && val >= 1000) {
      return `${symbol}${this.shortenNumber(val)}`;
    }

    return `${symbol}${val.toLocaleString('en-US', { maximumFractionDigits: 2 })}`;
  }
}

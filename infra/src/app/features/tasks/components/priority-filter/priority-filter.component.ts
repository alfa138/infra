import { Component, output, signal } from '@angular/core';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-priority-filter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './priority-filter.component.html',
  styleUrl: './priority-filter.component.scss'
})
export class PriorityFilterComponent {
  selected = signal<string>('all');
  filterChanged = output<string>();

  options = [
    { label: 'הכל', value: 'all', color: null },
    { label: 'גבוהה', value: 'high', color: 'var(--priority-high)' },
    { label: 'בינונית', value: 'medium', color: 'var(--priority-medium)' },
    { label: 'נמוכה', value: 'low', color: 'var(--priority-low)' }
  ];

  onFilterChange(value: string) {
    this.selected.set(value);
    this.filterChanged.emit(value);
  }
}

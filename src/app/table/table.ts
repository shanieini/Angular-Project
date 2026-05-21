import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-table',
  imports: [DatePipe],
  templateUrl: './table.html',
  styleUrl: './table.css',
})

export class Table {
  products = [
    {
      id: 1,
      name: 'מחשב נייד Dell',
      price: 4500,
      releaseDate: new Date('2026-01-15'),
      inStock: true,
      description: 'מחשב נייד חזק במיוחד למתכנתים, כולל מעבד חזק ודיסק מהיר.'
    },
    {
      id: 2,
      name: 'מסך גיימינג 27"',
      price: 1200,
      releaseDate: new Date('2025-11-01'),
      inStock: true,
      description: 'מסך קעור עם קצב רענון מהיר וצבעים עשירים.'
    },
    {
      id: 3,
      name: 'עכבר אלחוטי ארגונומי',
      price: 250,
      releaseDate: new Date('2026-03-10'),
      inStock: false,
      description: 'עכבר המותאם לעבודה ממושכת, מונע כאבים בפרק כף היד.'
    },
    {
      id: 4,
      name: 'מקלדת מכנית RGB',
      price: 400,
      releaseDate: new Date('2025-12-20'),
      inStock: true,
      description: 'מקלדת עם תאורת RGB, מתאימה לגיימרים ומקלידים מקצועיים.'
    },
    {
      id: 5,
      name: 'אוזניות אלחוטיות עם ביטול רעשים',
      price: 800,
      releaseDate: new Date('2026-02-05'),
      inStock: false,
      description: 'אוזניות עם טכנולוגיית ביטול רעשים, אידיאליות לעבודה בסביבה רועשת.'
    },
    {
      id: 6,
      name: 'מסך LED 24"',
      price: 600,
      releaseDate: new Date('2025-10-15'),
      inStock: true,
      description: 'מסך LED באיכות גבוהה, מתאים לגיימרים ומשתמשים בשימוש.daily.'
    }
  ];
}

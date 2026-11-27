import { Component } from '@angular/core';
import { Lista } from './components/lista/lista';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Lista],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
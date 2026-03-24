import { Component, HostListener } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'portfolio';
  opacity = 1;
  offset = 0;
  @HostListener('window:scroll', [])
  onScroll() {
    const scrollY = window.scrollY;

    // 控制消失速度（你可以调）
    this.opacity = Math.max(1 - scrollY / 400, 0);
    this.offset = Math.min(scrollY / 2, 100);
  }
}

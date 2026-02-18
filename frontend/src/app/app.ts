import { Component, signal } from '@angular/core';
import { Navbar } from "./layout/navbar/navbar";
import { Hero } from "./sections/hero/hero";
import { Footer } from "./layout/footer/footer";
import { Philosophy } from "./sections/philosophy/philosophy";
import { Projects } from "./sections/projects/projects";

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Footer, Philosophy, Projects],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('frontend');
}

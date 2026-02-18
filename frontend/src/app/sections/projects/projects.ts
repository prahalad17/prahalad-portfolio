import { Component } from '@angular/core';
import { Card } from "../../shared/components/card/card";
import { SectionTitle } from "../../shared/components/section-title/section-title";

@Component({
  selector: 'app-projects',
  imports: [Card, SectionTitle],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {

}

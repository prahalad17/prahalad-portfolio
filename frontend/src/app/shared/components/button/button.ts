import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [NgClass],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {

  @Input() label: string = '';

  @Input() variant: 'primary' | 'secondary' = 'primary'

}

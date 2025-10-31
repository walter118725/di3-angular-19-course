import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlightUpcoming]',
})
export class HighlightUpcomingDirective implements OnInit {
  @Input() appHighlightUpcoming!: Date | string;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}

  ngOnInit() {
    this.highlightIfUpcoming();
  }

  private highlightIfUpcoming() {
    if (!this.appHighlightUpcoming) return;

    const appointmentDate = new Date(this.appHighlightUpcoming);
    const today = new Date();
    const diffTime = appointmentDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Highlight appointments within the next 3 days
    if (diffDays >= 0 && diffDays <= 3) {
      this.renderer.addClass(this.el.nativeElement, 'border-start');
      this.renderer.addClass(this.el.nativeElement, 'border-4');

      if (diffDays === 0) {
        // Today - red
        this.renderer.addClass(this.el.nativeElement, 'border-danger');
        this.renderer.setStyle(this.el.nativeElement, 'background-color', '#fff5f5');
      } else if (diffDays === 1) {
        // Tomorrow - orange
        this.renderer.addClass(this.el.nativeElement, 'border-warning');
        this.renderer.setStyle(this.el.nativeElement, 'background-color', '#fffbf0');
      } else {
        // Within 3 days - blue
        this.renderer.addClass(this.el.nativeElement, 'border-info');
        this.renderer.setStyle(this.el.nativeElement, 'background-color', '#f0f9ff');
      }
    }
  }
}

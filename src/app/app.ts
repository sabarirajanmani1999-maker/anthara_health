import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { BreathingDivider } from '../breathing-divider/breathing-divider';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { Hero } from '../hero/hero';
import { Timeline } from '../timeline/timeline';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, BreathingDivider, Timeline, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit, OnDestroy {
  isPopupVisible = true;
  isPopupCompact = false;
  private compactTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.compactTimer = setTimeout(() => {
      this.isPopupCompact = true;
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.compactTimer) {
      clearTimeout(this.compactTimer);
    }
  }

  openBookingPopup(): void {
    this.isPopupCompact = false;
  }

  closeBookingPopup(): void {
    this.isPopupVisible = false;
  }

  @HostListener('window:scroll')
  onPageScroll(): void {
    if (!this.isPopupVisible) {
      this.isPopupVisible = true;
      this.isPopupCompact = true;
    }
  }
}

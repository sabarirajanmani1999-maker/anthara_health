import { TestBed } from '@angular/core/testing';
import { afterEach, vi } from 'vitest';
import { App } from './app';

describe('App', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the therapist profile', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('#hero-title')?.textContent).toContain('Ishwarya');
  });

  it('should render Anthara branding', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('#brand-link')?.textContent).toContain('Anthara');
    expect(compiled.querySelector('#brand-link')?.getAttribute('aria-label')).toBe(
      'Anthara home',
    );
    expect(compiled.querySelector('#hero-eyebrow')?.textContent).toContain('a gentle pause');
  });

  it('should render the support areas', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('#support-areas > article')).toHaveLength(8);
  });

  it('should render the therapy contact form', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('#contact-form')).not.toBeNull();
    expect(compiled.querySelector('#contact-name')).not.toBeNull();
    expect(compiled.querySelector('#contact-phone')).not.toBeNull();
    expect(compiled.querySelector('#contact-email')).not.toBeNull();
    expect(compiled.querySelector('#contact-description')).not.toBeNull();
  });

  it('should compact the booking popup after five seconds', () => {
    vi.useFakeTimers();
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    vi.advanceTimersByTime(5000);

    expect(fixture.componentInstance.isPopupCompact).toBe(true);
  });

  it('should close the booking popup only with the close button', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const closeButton = fixture.nativeElement.querySelector(
      '.booking-popup-close',
    ) as HTMLButtonElement;
    closeButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('#booking-popup')).toBeNull();
  });

  it('should close the booking popup when Lets talk is clicked', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const letsTalkLink = fixture.nativeElement.querySelector(
      '.booking-popup-action',
    ) as HTMLAnchorElement;
    letsTalkLink.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('#booking-popup')).toBeNull();
  });

  it('should show the compact booking popup after scrolling when closed', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    fixture.componentInstance.closeBookingPopup();
    fixture.componentInstance.onPageScroll();

    expect(fixture.componentInstance.isPopupVisible).toBe(true);
    expect(fixture.componentInstance.isPopupCompact).toBe(true);
  });
});

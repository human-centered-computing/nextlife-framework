import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { LandingPageComponent } from './landing-page.component';

describe('LandingPageComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingPageComponent],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('presents the public NextLife platform message', () => {
    const fixture = TestBed.createComponent(LandingPageComponent);
    fixture.detectChanges();

    const content = fixture.nativeElement.textContent;

    expect(content).toContain('Kurumunuzun dijital yaşam platformu.');
    expect(content).toContain('Kimlikten sürece, veriden karara tek platform.');
    expect(content).toContain('Güvenli erişim, merkezi denetim');
    expect(content).toContain('Tüm analiz, tasarım, geliştirme ve uygulama aşamaları');
    expect(content).toContain('Murat Delen');
  });

  it('lists all connected services', () => {
    const fixture = TestBed.createComponent(LandingPageComponent);
    fixture.detectChanges();

    expect(fixture.componentInstance.services()).toHaveLength(20);
    expect(fixture.nativeElement.querySelectorAll('.hero-app-cloud .orbit-service')).toHaveLength(20);
    expect(fixture.nativeElement.textContent).toContain('NextDeveloper');
    expect(fixture.nativeElement.textContent).toContain('NextConfig');
  });
});

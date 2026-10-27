import { isPlatformBrowser } from '@angular/common';
import { Component, PLATFORM_ID, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { LanguageSwitcherComponent } from '../../shared/ui/language-switcher/language-switcher.component';

interface PlatformValue {
  icon: string;
  title: string;
  description: string;
}

interface PlatformService {
  code: string;
  name: string;
  description: string;
}

interface DeveloperBenefit {
  icon: string;
  title: string;
  description: string;
}

interface DeveloperTool {
  name: string;
  description: string;
}

@Component({
  selector: 'nl-landing-page',
  standalone: true,
  imports: [RouterLink, TranslatePipe, LanguageSwitcherComponent, TranslatePipe],
  template: `
    <div class="landing-page">
      <header class="landing-header">
        <a class="landing-brand landing-header-logo" routerLink="/" [attr.aria-label]="'landing.homeAria' | translate">
          <img src="assets/logos/logo.svg" alt="NextLife" />
        </a>

        <button
          type="button"
          class="mobile-nav-toggle"
          [attr.aria-expanded]="mobileMenuOpen"
          aria-controls="landing-navigation"
          [attr.aria-label]="'landing.menuToggle' | translate"
          (click)="mobileMenuOpen = !mobileMenuOpen"
        >
          <span></span><span></span><span></span>
        </button>

        <nav id="landing-navigation" class="landing-nav" [class.open]="mobileMenuOpen" [attr.aria-label]="'landing.mainMenu' | translate">
          <a href="#platform" (click)="closeMobileMenu()">{{ 'landing.platform' | translate }}</a>
<!--          <a href="#promo-video" (click)="closeMobileMenu()">{{ 'landing.promoVideo' | translate }}</a>-->
          <a href="#services" (click)="closeMobileMenu()">{{ 'landing.services' | translate }}</a>
          <a href="#developer" (click)="closeMobileMenu()">{{ 'developer.nav' | translate }}</a>
          <a href="#security" (click)="closeMobileMenu()">{{ 'landing.security' | translate }}</a>
          <nl-language-switcher />
          <a class="nav-login" routerLink="/home" (click)="closeMobileMenu()">{{ 'landing.applications' | translate }}</a>
        </nav>
      </header>

      <main>
        <section class="landing-hero" aria-labelledby="hero-title">
          <div class="hero-glow hero-glow-one"></div>
          <div class="hero-glow hero-glow-two"></div>

          <div class="hero-copy">
            <div class="hero-badges">
              <span class="core-badge">
                <i></i> {{ 'digitalManagementPlatform' | translate }}
              </span>
              @if (isLocalEnvironment) {
                <span class="environment-badge">{{ 'common.localEnvironment' | translate }}</span>
              }
            </div>

            <h1 id="hero-title">{{ 'landing.heroTitle' | translate }}</h1>
            <p class="hero-slogan">{{ 'landing.heroSlogan' | translate }}</p>
            <p class="hero-description">{{ 'landing.heroDescription' | translate }}</p>

            <div class="hero-actions">
              <button type="button" class="button button-primary" (click)="login()">
                {{ 'landing.login' | translate }} <span aria-hidden="true">→</span>
              </button>
              <a class="button button-secondary" href="#platform">{{ 'landing.explore' | translate }}</a>
            </div>

            <div class="trust-row" aria-label="Platform özellikleri">
              <span><i>✓</i> {{ 'landing.singleIdentity' | translate }}</span>
              <span><i>✓</i> {{ 'landing.centralAuthority' | translate }}</span>
              <span><i>✓</i> {{ 'landing.auditableProcesses' | translate }}</span>
            </div>
          </div>

          <div class="hero-visual">
            <div class="platform-orbit orbit-one" aria-hidden="true"></div>
            <div class="platform-orbit orbit-two" aria-hidden="true"></div>
            <div class="platform-core" aria-hidden="true">
              <img src="assets/logos/nextlife-mark.svg" alt="" />
            </div>
            <div class="category-orbit-cloud" aria-hidden="true">
              @for (category of categories(); track category.name; let index = $index) {
                <div class="orbit-service category-orbit-item" [class]="'orbit-service category-orbit-item category-orbit-' + index">
                  <span>{{ category.code }}</span>
                  <strong>{{ category.name }}</strong>
                </div>
              }
            </div>
            <a
              class="hero-ecosystem-summary"
              href="https://canva.link/firvyi8xf543wez"
              target="_blank"
              [attr.aria-label]="'landing.promoVideo' | translate"
            >
              <strong>▶</strong>
              <span>{{ 'landing.promoVideo' | translate }}</span>
            </a>
          </div>
        </section>
        
        <section id="platform" class="landing-section intro-section">
          <div class="section-heading">
            <span class="section-kicker">{{ 'landing.integratedPlatform' | translate }}</span>
            <h2>{{ 'landing.whatIsTitle' | translate }}</h2>
          </div>
          <p class="intro-copy">{{ 'landing.whatIsText' | translate }}</p>
        </section>
        
        <section id="promo-video" class="landing-section promo-video-section" aria-labelledby="promo-video-title">
          <div class="section-heading centered promo-video-heading">
            <span class="section-kicker">NextLife</span>
            <h2 id="promo-video-title">{{ 'landing.promoVideo' | translate }}</h2>
            <p>{{ 'landing.heroSlogan' | translate }}</p>
          </div>

          <div class="promo-video-card">
            <video
              controls
              preload="metadata"
              playsinline
              poster="assets/videos/nextlife-intro-poster.png"
              [attr.aria-label]="'landing.promoVideo' | translate"
            >
              <source src="assets/videos/nextlife-intro.mp4" type="video/mp4" />
              {{ 'landing.promoVideo' | translate }}
            </video>
          </div>
        </section>

       

        <section class="landing-section values-section" aria-labelledby="values-title">
          <div class="section-heading centered">
            <span class="section-kicker">{{ 'landing.commonStandard' | translate }}</span>
            <h2 id="values-title">{{ 'landing.valuesTitle' | translate }}</h2>
          </div>
          <div class="values-grid">
            @for (value of values(); track value.title) {
              <article class="value-card">
                <span class="card-icon">{{ value.icon }}</span>
                <h3>{{ value.title }}</h3>
                <p>{{ value.description }}</p>
              </article>
            }
          </div>
        </section>

        <section id="services" class="services-section" aria-labelledby="services-title">
          <div class="landing-section">
            <div class="services-heading">
              <div class="section-heading">
                <span class="section-kicker light">{{ 'landing.platformEcosystem' | translate }}</span>
                <h2 id="services-title">{{ 'landing.connectedServices' | translate }}</h2>
              </div>
              <p>{{ 'landing.servicesText' | translate }}</p>
            </div>

            <div class="services-grid">
              @for (service of services(); track service.name) {
                <article class="service-card">
                  <span class="service-code">{{ service.code }}</span>
                  <div>
                    <h3>{{ service.name }}</h3>
                    <p>{{ service.description }}</p>
                  </div>
                  <span class="service-arrow" aria-hidden="true">↗</span>
                </article>
              }
            </div>
          </div>
        </section>

        <section id="developer" class="developer-section" aria-labelledby="developer-title">
          <div class="landing-section">
            <div class="developer-intro">
              <div>
                <span class="section-kicker">{{ 'developer.kicker' | translate }}</span>
                <h2 id="developer-title">{{ 'developer.title' | translate }}</h2>
                <p class="developer-lead">{{ 'developer.lead' | translate }}</p>
              </div>
              <aside class="developer-manifesto">
                <span>NextDeveloper</span>
                <h3>{{ 'developer.futureTitle' | translate }}</h3>
                <p>{{ 'developer.futureText' | translate }}</p>
                <div class="developer-tags" aria-label="Developer platform standards">
                  <span>Platform Engineering</span>
                  <span>DevSecOps</span>
                  <span>Observability</span>
                  <span>AI Assisted</span>
                </div>
              </aside>
            </div>

            <div class="developer-heading">
              <span>{{ 'developer.benefitsKicker' | translate }}</span>
              <h3>{{ 'developer.benefitsTitle' | translate }}</h3>
            </div>

            <div class="developer-benefits">
              @for (benefit of developerBenefits(); track benefit.title) {
                <article class="developer-benefit-card">
                  <span class="developer-benefit-icon">{{ benefit.icon }}</span>
                  <div>
                    <h4>{{ benefit.title }}</h4>
                    <p>{{ benefit.description }}</p>
                  </div>
                </article>
              }
            </div>

            <div class="developer-experience">
              <div class="developer-experience-copy">
                <span class="section-kicker light">{{ 'developer.experienceKicker' | translate }}</span>
                <h3>{{ 'developer.experienceTitle' | translate }}</h3>
                <p>{{ 'developer.experienceText' | translate }}</p>
              </div>
              <div class="developer-tool-grid">
                @for (tool of developerTools(); track tool.name) {
                  <article>
                    <strong>{{ tool.name }}</strong>
                    <span>{{ tool.description }}</span>
                  </article>
                }
              </div>
            </div>

            <div class="developer-slogan">
              <span>{{ 'developer.sloganLabel' | translate }}</span>
              <strong>{{ 'developer.slogan' | translate }}</strong>
            </div>
          </div>
        </section>

        <section id="security" class="landing-section security-section" aria-labelledby="security-title">
          <div class="security-panel">
            <div class="security-visual" aria-hidden="true">
              <div class="shield">
                <span class="shield-lock"></span>
              </div>
              <span class="security-ring ring-one"></span>
              <span class="security-ring ring-two"></span>
            </div>
            <div class="security-copy">
              <span class="section-kicker">{{ 'landing.securityStandard' | translate }}</span>
              <h2 id="security-title">{{ 'landing.securityTitle' | translate }}</h2>
              <p>{{ 'landing.securityText' | translate }}</p>
              <ul>
                @for (item of securityItems(); track item) {
                  <li><span>✓</span>{{ item }}</li>
                }
              </ul>
            </div>
          </div>
        </section>

        <section class="landing-cta">
          <div>
            <span class="section-kicker light">{{ 'landing.connect' | translate }}</span>
            <h2>{{ 'landing.ctaTitle' | translate }}</h2>
          </div>
          <button type="button" class="button button-light" (click)="login()">
            {{ 'landing.login' | translate }} <span aria-hidden="true">→</span>
          </button>
        </section>
      </main>

      <footer class="landing-footer">
        <a class="landing-brand footer-brand" routerLink="/">
          <img src="assets/logos/nextlife-mark.svg" alt="" />
        </a>
        <p class="footer-credit">
          {{ 'landing.creditBefore' | translate }}
          <a href="https://muratdelen.com" target="_blank" rel="noopener noreferrer">Murat Delen</a>
          {{ 'landing.creditAfter' | translate }}
        </p>
        <small>© {{ currentYear }} NextLife</small>
      </footer>
    </div>
  `,
  styles: [`
    .category-orbit-cloud {
      position: absolute;
      inset: 0;
      z-index: 2;
    }

    .category-orbit-item {
      position: absolute;
      width: 160px;
    }

    .category-orbit-0 {
      top: 4%;
      left: 50%;
      transform: translateX(-50%);
    }

    .category-orbit-1 {
      top: 25%;
      right: 0;
    }

    .category-orbit-2 {
      right: 0;
      bottom: 25%;
    }

    .category-orbit-3 {
      bottom: 4%;
      left: 50%;
      transform: translateX(-50%);
    }

    .category-orbit-4 {
      bottom: 25%;
      left: 0;
    }

    .category-orbit-5 {
      top: 25%;
      left: 0;
    }

    .promo-video-section {
      display: grid;
      gap: 34px;
      padding-top: 96px;
      padding-bottom: 96px;
    }

    .promo-video-heading p {
      max-width: 760px;
      margin: 0;
      color: #667e91;
      font-size: 16px;
      line-height: 1.7;
    }

    .promo-video-card {
      position: relative;
      overflow: hidden;
      padding: 14px;
      border: 1px solid #dceaf0;
      border-radius: 28px;
      background:
        linear-gradient(135deg, rgba(8, 127, 134, 0.12), rgba(15, 47, 73, 0.08)),
        #fff;
      box-shadow: 0 30px 90px rgba(15, 47, 73, 0.14);
    }

    .promo-video-card video {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 9;
      border: 0;
      border-radius: 20px;
      background: #071a2c;
      object-fit: cover;
    }

    @media (max-width: 1040px) {
      .category-orbit-item {
        width: 190px;
      }
    }

    @media (max-width: 720px) {
      .promo-video-section {
        padding-top: 64px;
        padding-bottom: 64px;
      }

      .promo-video-card {
        padding: 8px;
        border-radius: 20px;
      }

      .promo-video-card video {
        border-radius: 14px;
      }
    }
  `]
})
export class LandingPageComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly i18n = inject(I18nService);

  mobileMenuOpen = false;
  readonly currentYear = new Date().getFullYear();
  readonly isLocalEnvironment =
    isPlatformBrowser(this.platformId) &&
    ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname);

  readonly values = computed<PlatformValue[]>(() => {
    this.i18n.language();
    return [
      { icon: 'ID', title: this.i18n.translate('value.identity.title'), description: this.i18n.translate('value.identity.description') },
      { icon: 'RL', title: this.i18n.translate('value.authority.title'), description: this.i18n.translate('value.authority.description') },
      { icon: 'LG', title: this.i18n.translate('value.traceability.title'), description: this.i18n.translate('value.traceability.description') },
      { icon: 'NX', title: this.i18n.translate('value.services.title'), description: this.i18n.translate('value.services.description') }
    ];
  });

  readonly services = computed<PlatformService[]>(() => {
    this.i18n.language();
    return [
      { code: 'ID', name: 'NextID', description: this.i18n.translate('service.nextid') },
      { code: 'RL', name: 'NextRole', description: this.i18n.translate('service.nextrole') },
      { code: 'LG', name: 'NextLog', description: this.i18n.translate('service.nextlog') },
      { code: 'FL', name: 'NextFlow', description: this.i18n.translate('service.nextflow') },
      { code: 'AP', name: 'NextApproval', description: this.i18n.translate('service.nextapproval') },
      { code: 'FM', name: 'NextForm', description: this.i18n.translate('service.nextform') },
      { code: 'CL', name: 'NextCollect', description: this.i18n.translate('service.nextcollect') },
      { code: 'DT', name: 'NextData', description: this.i18n.translate('service.nextdata') },
      { code: 'DC', name: 'NextDocs', description: this.i18n.translate('service.nextdocs') },
      { code: 'SR', name: 'NextSearch', description: this.i18n.translate('service.nextsearch') },
      { code: 'VW', name: 'NextView', description: this.i18n.translate('service.nextview') },
      { code: 'TS', name: 'NextTask', description: this.i18n.translate('service.nexttask') },
      { code: 'VC', name: 'NextVoice', description: this.i18n.translate('service.nextvoice') },
      { code: 'VT', name: 'NextVote', description: this.i18n.translate('service.nextvote') },
      { code: 'MS', name: 'NextMessage', description: this.i18n.translate('service.nextmessage') },
      { code: 'AI', name: 'NextAI', description: this.i18n.translate('service.nextai') },
      { code: 'DV', name: 'NextDeveloper', description: this.i18n.translate('service.nextdeveloper') },
      { code: 'TN', name: 'NextTenant', description: this.i18n.translate('service.nexttenant') },
      { code: 'GW', name: 'NextGateway', description: this.i18n.translate('service.nextgateway') },
      { code: 'EV', name: 'NextEventBus', description: this.i18n.translate('service.nexteventbus') },
      { code: 'CF', name: 'NextConfig', description: this.i18n.translate('service.nextconfig') }
    ];
  });

  readonly categories = computed<PlatformService[]>(() => {
    this.i18n.language();
    return [
      { code: 'ID', name: this.i18n.translate('category.identityAccess'), description: '' },
      { code: 'FLOW', name: this.i18n.translate('category.processWorkflow'), description: '' },
      { code: 'FORM', name: this.i18n.translate('category.formsData'), description: '' },
      { code: 'AI', name: this.i18n.translate('category.aiDeveloper'), description: '' },
      { code: 'DATA', name: this.i18n.translate('category.analyticsDecision'), description: '' },
      { code: 'DOC', name: this.i18n.translate('category.documentsKnowledge'), description: '' }
    ];
  });

  readonly securityItems = computed(() => {
    this.i18n.language();
    return ['security.sso', 'security.rbac', 'security.mfa', 'security.logging', 'security.audit', 'security.standard']
      .map((key) => this.i18n.translate(key));
  });

  readonly developerBenefits = computed<DeveloperBenefit[]>(() => {
    this.i18n.language();
    return [
      { icon: 'STD', title: this.i18n.translate('developer.benefit.standard.title'), description: this.i18n.translate('developer.benefit.standard.text') },
      { icon: 'ID', title: this.i18n.translate('developer.benefit.identity.title'), description: this.i18n.translate('developer.benefit.identity.text') },
      { icon: 'LOG', title: this.i18n.translate('developer.benefit.errors.title'), description: this.i18n.translate('developer.benefit.errors.text') },
      { icon: 'FLW', title: this.i18n.translate('developer.benefit.flow.title'), description: this.i18n.translate('developer.benefit.flow.text') },
      { icon: 'DAT', title: this.i18n.translate('developer.benefit.data.title'), description: this.i18n.translate('developer.benefit.data.text') },
      { icon: 'MSG', title: this.i18n.translate('developer.benefit.message.title'), description: this.i18n.translate('developer.benefit.message.text') },
      { icon: 'SEC', title: this.i18n.translate('developer.benefit.security.title'), description: this.i18n.translate('developer.benefit.security.text') },
      { icon: 'AI', title: this.i18n.translate('developer.benefit.ai.title'), description: this.i18n.translate('developer.benefit.ai.text') },
      { icon: 'MEM', title: this.i18n.translate('developer.benefit.memory.title'), description: this.i18n.translate('developer.benefit.memory.text') }
    ];
  });

  readonly developerTools = computed<DeveloperTool[]>(() => {
    this.i18n.language();
    return [
      'NextID', 'NextRole', 'NextLog', 'NextFlow', 'NextApproval', 'NextForm',
      'NextCollect', 'NextData', 'NextDocs', 'NextSearch', 'NextView', 'NextTask',
      'NextMessage', 'NextAI'
    ].map((name) => ({
      name,
      description: this.i18n.translate(`developer.tool.${name.toLocaleLowerCase()}`)
    }));
  });

  async login(): Promise<void> {
    this.mobileMenuOpen = false;

    if (await this.auth.initialize().catch(() => false)) {
      void this.router.navigate(['/home']);
      return;
    }

    await this.auth.login('/home');
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }
}

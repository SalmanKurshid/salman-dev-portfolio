import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { PortfolioService } from '@core/services/portfolio.service';
import { SectionHeadingComponent } from '@shared/components/section-heading/section-heading.component';
import { RevealDirective } from '@shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionHeadingComponent, RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  private readonly portfolio = inject(PortfolioService);
  readonly profile = this.portfolio.profile;
  readonly timeline = this.portfolio.timeline;

  readonly highlights = [
    {
      icon: '✨',
      title: 'Generative AI features',
      text: 'OpenAI, Anthropic Claude and Google Gemini integrations, prompt design, agent tools, MCP integrations and streaming chat interfaces for Zimmer.',
    },
    {
      icon: '🧩',
      title: 'Reusable Angular architecture',
      text: 'A shared library of Angular components and services adopted across teams, cutting UI development effort by ~30%.',
    },
    {
      icon: '🔌',
      title: 'APIs and integrations',
      text: 'REST APIs and direct integrations with Facebook Ads, Taboola and the TikTok Business API, including OAuth 2.0.',
    },
    {
      icon: '👥',
      title: 'Team leadership',
      text: 'Led teams of 3–4 engineers from requirements to production release, ran code reviews and mentored junior developers.',
    },
  ];
}

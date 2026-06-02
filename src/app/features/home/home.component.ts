import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';

import { SeoService } from '@core/services/seo.service';
import { HeroComponent } from '@features/hero/hero.component';
import { AboutComponent } from '@features/about/about.component';
import { SkillsComponent } from '@features/skills/skills.component';
import { ExperienceComponent } from '@features/experience/experience.component';
import { ProjectsComponent } from '@features/projects/projects.component';
import { GithubComponent } from '@features/github/github.component';
import { ResumeComponent } from '@features/resume/resume.component';
import { TestimonialsComponent } from '@features/testimonials/testimonials.component';
import { ContactComponent } from '@features/contact/contact.component';

@Component({
  selector: 'app-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ExperienceComponent,
    ProjectsComponent,
    GithubComponent,
    ResumeComponent,
    TestimonialsComponent,
    ContactComponent,
  ],
  template: `
    <app-hero />
    <app-about />
    <app-skills />
    <app-experience />
    <app-projects />
    <app-github />
    <app-resume />
    <app-testimonials />
    <app-contact />
  `,
})
export class HomeComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.update({
      title: 'Salman Barbhuiya — MEAN Stack Developer',
      description:
        'MEAN Stack Developer with 4+ years building scalable web applications using Angular, Node.js, Express, and MongoDB.',
      url: 'https://salman-barbhuiya-portfolio.vercel.app/',
    });
  }
}

import { Injectable, signal } from '@angular/core';

import {
  Profile,
  SkillCategory,
  Testimonial,
  TimelineItem,
  NavItem,
} from '@core/models/portfolio.models';
import { NAV_ITEMS, PROFILE } from '@data/profile.data';
import { SKILL_CATEGORIES, TIMELINE } from '@data/skills.data';
import { TESTIMONIALS } from '@data/testimonials.data';

/**
 * Read-only source of truth for static portfolio content. Exposes everything
 * as signals so components can consume it reactively with zero loading state.
 */
@Injectable({ providedIn: 'root' })
export class PortfolioService {
  readonly profile = signal<Profile>(PROFILE).asReadonly();
  readonly navItems = signal<readonly NavItem[]>(NAV_ITEMS).asReadonly();
  readonly skillCategories =
    signal<readonly SkillCategory[]>(SKILL_CATEGORIES).asReadonly();
  readonly timeline = signal<readonly TimelineItem[]>(TIMELINE).asReadonly();
  readonly testimonials =
    signal<readonly Testimonial[]>(TESTIMONIALS).asReadonly();
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MobilityExercise {
  id: string;
  title: string;
  duration: string;
  level: 'PRINCIPIANTE' | 'INTERMEDIO' | 'AVANZADO' | 'ACTIVACIÓN' | 'TODOS NIVELES';
  image: string;
  description: string;
  steps: string[];
}

export interface ServiceItem {
  id: string;
  num: string;
  title: string;
  description: string;
  ctaText: string;
  variant: 'red' | 'yellow' | 'grey';
}

export interface FreeResource {
  id: string;
  title: string;
  subtitle: string;
  duration?: string;
  steps?: string[];
  tips?: string[];
}

export interface Testimonial {
  id: string;
  stars: number;
  text: string;
  author: string;
  role: string;
  avatarLetter: string;
}

export interface BookingSlot {
  day: string;
  date: string;
  times: string[];
}

import { importProvidersFrom } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { TranslateModule } from '@ngx-translate/core';

/**
 * Providers every component/service spec in this app needs.
 *
 * The generated specs configured a bare TestBed, so any component touching an
 * HTTP service, the router, translations or animations failed to instantiate.
 * Spreading this into `providers` covers all four.
 *
 * `provideHttpClientTesting` is included so specs never hit the network — add
 * `HttpTestingController` expectations in a spec when you want to assert calls.
 */
export const commonTestProviders = [
  provideHttpClient(),
  provideHttpClientTesting(),
  provideRouter([]),
  provideNoopAnimations(),
  importProvidersFrom(TranslateModule.forRoot()),
];

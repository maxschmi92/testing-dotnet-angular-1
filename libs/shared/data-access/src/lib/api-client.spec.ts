import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController,
} from '@angular/common/http/testing';
import { ApiV1Service } from './generated/api.service';

/**
 * Smoke tests for the generated OpenAPI client — verifies the methods hit the
 * expected relative routes (which the dev proxy / nginx forward to the API).
 */
describe('ApiV1Service (generated client)', () => {
  let service: ApiV1Service;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ApiV1Service);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('getUsers issues GET /api/users', () => {
    service.getUsers().subscribe();
    const req = http.expectOne('/api/users');
    expect(req.request.method).toBe('GET');
    req.flush([]);
  });

  it('createUser issues POST /api/users with the payload', () => {
    service
      .createUser({ name: 'Ada Lovelace', email: 'ada@example.com' })
      .subscribe();
    const req = http.expectOne('/api/users');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      name: 'Ada Lovelace',
      email: 'ada@example.com',
    });
    req.flush({});
  });
});

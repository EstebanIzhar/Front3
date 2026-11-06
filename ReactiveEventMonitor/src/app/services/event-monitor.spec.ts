import { TestBed } from '@angular/core/testing';

import { EventMonitor } from './event-monitor';

describe('EventMonitor', () => {
  let service: EventMonitor;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventMonitor);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GreetingForm } from './greeting-form';

describe('GreetingForm', () => {
  let component: GreetingForm;
  let fixture: ComponentFixture<GreetingForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GreetingForm],
    }).compileComponents();

    fixture = TestBed.createComponent(GreetingForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

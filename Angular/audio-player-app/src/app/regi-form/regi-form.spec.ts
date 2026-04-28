import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegiForm } from './regi-form';

describe('RegiForm', () => {
  let component: RegiForm;
  let fixture: ComponentFixture<RegiForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegiForm],
    }).compileComponents();

    fixture = TestBed.createComponent(RegiForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

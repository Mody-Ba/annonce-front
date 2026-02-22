import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDataLayout } from './user-data-layout';

describe('UserDataLayout', () => {
  let component: UserDataLayout;
  let fixture: ComponentFixture<UserDataLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDataLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserDataLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

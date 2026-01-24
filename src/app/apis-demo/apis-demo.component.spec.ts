import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApisDemoComponent } from './apis-demo.component';

describe('ApisDemoComponent', () => {
  let component: ApisDemoComponent;
  let fixture: ComponentFixture<ApisDemoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApisDemoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApisDemoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

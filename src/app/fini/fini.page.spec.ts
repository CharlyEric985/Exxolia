import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FiniPage } from './fini.page';

describe('FiniPage', () => {
  let component: FiniPage;
  let fixture: ComponentFixture<FiniPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(FiniPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

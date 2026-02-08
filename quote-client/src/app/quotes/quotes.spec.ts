import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Quotes } from './quotes';
import { HttpClientTestingModule } from '@angular/common/http/testing'; // Required to fake the backend

describe('Quotes', () => {
  let component: Quotes;
  let fixture: ComponentFixture<Quotes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // We import the component (since it's standalone) 
      // AND the testing module for HTTP
      imports: [Quotes, HttpClientTestingModule] 
    })
    .compileComponents();

    fixture = TestBed.createComponent(Quotes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
import { Component } from '@angular/core';
import { AddCandidateComponent, Candidate } from './pages/add-candidate/add-candidate.component';

@Component({
  selector: 'app-root',
  imports: [AddCandidateComponent],
  template: `<app-add-candidate (submitted)="onSubmitted($event)" />`,
})
export class App {
  onSubmitted(candidate: Candidate): void {
    // Replace with a call to your API.
    console.log('Candidate added', candidate);
  }
}

import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../services/portfolio';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent {
  portfolioData = computed(() => this.portfolioService.getPortfolioData());

  formData = signal({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  get formDataValue() {
    return this.formData();
  }

  isSubmitting = signal(false);
  submitStatus = signal<'success' | 'error' | null>(null);
  submitMessage = signal('');

  constructor(private portfolioService: PortfolioService) { }

  onSubmit(): void {
    const form = this.formDataValue;
    if (!form.name || !form.email || !form.message) {
      this.submitStatus.set('error');
      this.submitMessage.set('Please fill in all required fields.');
      return;
    }

    this.isSubmitting.set(true);
    this.submitStatus.set(null);

    // Simulate form submission
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.submitStatus.set('success');
      this.submitMessage.set('Thank you for your message! I\'ll get back to you soon. 🎉');

      // Reset form
      this.formData.set({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

      // Clear status after 5 seconds
      setTimeout(() => {
        this.submitStatus.set(null);
      }, 5000);
    }, 1500);
  }
}

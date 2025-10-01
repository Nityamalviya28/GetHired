import { Component, OnInit } from '@angular/core';
import { Job, JobService } from './job.service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  jobs: Job[] = [];
  newJob: Job = {
    title: '',
    company: '',
    location: '',
    description: ''
  };

  isLoading = false;
  errorMessage: string | null = null;

  constructor(private jobService: JobService) {}

  ngOnInit(): void {
    this.loadJobs();
  }

  loadJobs(): void {
    this.isLoading = true;
    this.errorMessage = null;
    this.jobService.getJobs().subscribe({
      next: (data) => {
        this.jobs = data;
        this.isLoading = false;
        console.log('Jobs loaded successfully', this.jobs);
      },
      error: (error) => {
        this.errorMessage = 'Failed to load jobs. Please try again later.';
        this.isLoading = false;
        console.error('Error loading jobs:', error);
      }
    });
  }

  onPostJob(form: NgForm): void {
    if (!form.valid) return;

    // We can add a simple "submitting" state if we want, but for now we'll focus on the main loading
    this.errorMessage = null;

    this.jobService.addJob(this.newJob).subscribe({
      next: (savedJob) => {
        console.log('Job posted successfully', savedJob);
        this.jobs.unshift(savedJob); // Add the new job to the top of the list
        this.resetForm(form);
      },
      error: (error) => {
        this.errorMessage = 'Failed to post job. Please check your connection and try again.';
        console.error('Error posting job:', error);
      }
    });
  }

  resetForm(form: NgForm): void {
    form.resetForm();
    this.newJob = { title: '', company: '', location: '', description: '' };
  }
}

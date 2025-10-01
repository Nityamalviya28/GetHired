// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class JobService {

//   constructor() { }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Define the structure of a Job object
export interface Job {
  _id?: string;
  title: string;
  company: string;
  location: string;
  description: string;
  postedAt?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class JobService {
  // This is the URL of the backend API you have running
  private apiUrl = 'http://localhost:3000/api/jobs'; 

  constructor(private http: HttpClient) { }

  getJobs(): Observable<Job[]> {
    return this.http.get<Job[]>(this.apiUrl);
  }

  addJob(job: Job): Observable<Job> {
    return this.http.post<Job>(this.apiUrl, job);
  }
}

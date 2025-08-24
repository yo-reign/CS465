import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { Authentication } from '../services/authentication';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css',
  providers: [TripData]
})
export class TripListingComponent implements OnInit {
  trips: Trip[] = [];
  viewTrips: Trip[] = [];
  message = '';
  q = '';

  constructor(
    private tripData: TripData,
    private router: Router,
    private authenticationService: Authentication
  ) {
    console.log('trip-listing constructor');
  }

  public addTrip(): void {
    this.router.navigate(['add-trip']);
  }

  public editTrip(trip: Trip): void {
    try {
      localStorage.setItem('tripCode', trip.code);
    } catch { }
    this.router.navigate(['edit-trip']);
  }

  public onSearch(q: string): void {
    this.q = q;
    this.applyFilter();
  }

  private applyFilter(): void {
    const term = this.q.toLowerCase().trim();
    if (!term) {
      this.viewTrips = [...this.trips];
      return;
    }
    this.viewTrips = this.trips.filter((t) => {
      const haystack = [
        t.code,
        t.name,
        t.resort,
        t.description,
        t.start,
        t.length
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(term);
    });
  }

  private getStuff(): void {
    this.tripData.getTrips().subscribe({
      next: (value: any) => {
        this.trips = value || [];
        this.applyFilter();
        if (this.trips.length > 0) {
          this.message = 'There are ' + this.trips.length + ' trips available.';
        } else {
          this.message = 'There were no trips retrieved from the database';
        }
        console.log(this.message);
      },
      error: (error: any) => {
        console.log('Error: ' + error);
      }
    });
  }

  ngOnInit(): void {
    console.log('ngOnInit');
    this.getStuff();
  }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }
}

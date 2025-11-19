import { Component, OnInit } from '@angular/core';
import { ServicenameService } from '../service/servicename.service';

@Component({
  selector: 'app-triptype',
  templateUrl: './triptype.component.html',
  styleUrls: ['./triptype.component.css']
})
export class TriptypeComponent implements OnInit {

  inputvalues:any=
  {
    start_date: '',
    end_date: '',
    trip_type: '',
    destination: '',
    budget: null
  }

  apiResponse: any = null;
  loading: boolean = false;
  error: string = '';

  triptype: string[] = [
    'Business Trip',
    'Relax',
    'Adventure',
    'Family'
  ]
  
  constructor(private geminiService: ServicenameService) { }

  ngOnInit(): void {
  }

  submitTrip(): void {
    if (!this.inputvalues.destination || !this.inputvalues.trip_type) {
      this.error = 'Please fill in all required fields';
      return;
    }

    this.loading = true;
    this.error = '';
    this.apiResponse = null;

    // Call the Gemini API service
    this.geminiService.sendrequesttogemini({
      goals: this.inputvalues.trip_type,
      diet: this.inputvalues.destination,
      activity: this.inputvalues.budget
    }).subscribe(
      (response) => {
        console.log('Gemini API response:', response);
        
        // Extract the text content from the API response
        if (response && response.candidates && response.candidates.length > 0) {
          const textContent = response.candidates[0]?.content?.parts?.[0]?.text;
          if (textContent) {
            try {
              // Parse the JSON string returned by Gemini
              this.apiResponse = JSON.parse(textContent);
            } catch (e) {
              // If it's not JSON, just display as plain text
              this.apiResponse = { rawText: textContent };
            }
          } else {
            this.apiResponse = response;
          }
        } else {
          this.apiResponse = response;
        }
        
        this.loading = false;
      },
      (error) => {
        console.error('Error from Gemini API:', error);
        this.error = 'Failed to get response from Gemini API. Please try again.';
        this.loading = false;
      }
    );
  }

}
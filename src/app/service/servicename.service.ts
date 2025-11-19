import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ServicenameService {

  constructor(private http: HttpClient) { }
 sendrequesttogemini(param: any) {
  const apiKey = "AIzaSyDrSS8_R0wY-m1kllpAp6YWXseSxdMVHlI";
  const model = "gemini-2.0-flash"; 
  
  const body = {
    contents: [
      {
        parts: [
          { 
            text: `You are a travel planning assistant. Based on the following trip details, generate a comprehensive travel plan with the following sections in JSON format:

Trip Type: ${param.goals}
Destination: ${param.diet}
Budget: $${param.activity}

Return a JSON object with this exact structure:
{
  "title": [
    {
      "Name": "Day-wise travel plan",
      "text": ["Day 1: ...", "Day 2: ...", "Day 3: ..."]
    },
    {
      "Name": "Accommodation suggestions",
      "text": ["Option 1: Hotel name and details", "Option 2: ..."]
    },
    {
      "Name": "Local food recommendations",
      "text": ["Restaurant 1: ...", "Restaurant 2: ..."]
    },
    {
      "Name": "Packing checklist",
      "text": ["Item 1", "Item 2", "Item 3"]
    },
    {
      "Name": "Travel safety tips",
      "text": ["Tip 1: ...", "Tip 2: ..."]
    },
    {
      "Name": "Estimated cost breakdown",
      "text": ["Accommodation: $...", "Food: $...", "Activities: $...", "Total: $..."]
    }
  ]
}

Generate detailed and helpful suggestions for each section based on the trip type, destination, and budget provided.` 
          }
        ]
      }
    ],
    generationConfig: {
      responseMimeType: 'application/json'
    }
  };

  return this.http.post<any>(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    body
  );
}
     
}

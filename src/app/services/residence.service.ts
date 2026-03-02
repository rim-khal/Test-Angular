import { Injectable } from '@angular/core';
import { Residence } from '../models/residence';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ResidenceService {
constructor(private http: HttpClient) { }



  getAllResidences(): Observable<Residence> {

    return this.http.get<Residence>('http://localhost:3000/residences')
  }



  getresidence(id: any) {

    return this.http.get('http://localhost:3000/residences' + '/' + id)
  }


  
  deleteresidence(id: any): Observable<Residence> {

   
    return this.http.delete<Residence>('http://localhost:3000/residences' + '/' + id)
  }


 
  CreatetResidence(residence: Residence): Observable<Residence> {

    return this.http.post<Residence>('http://localhost:3000/residences', residence)
  }


  updateresidence(id: any, residence: Residence) {

    
    return this.http.put('http://localhost:3000/residences' + '/' + id, residence)
  }
}

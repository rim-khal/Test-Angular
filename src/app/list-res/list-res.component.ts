import { Component, OnInit } from '@angular/core';
import { Residence } from '../models/residence';
import { ResidenceService } from '../services/residence.service';
import { Router } from 'express';

@Component({
  selector: 'app-list-res',
  templateUrl: './list-res.component.html',
  styleUrl: './list-res.component.css'
})
export class ListResComponent implements OnInit{
  residences: Residence[] = [];
 constructor( private residenceservice: ResidenceService,
   ) {}
 ngOnInit(): void {
    this.residenceservice.getAllResidences().subscribe((data: any) => {
      this.residences = data;
    });
  }
  
  deleteresidence(id:any):void{
if (id === undefined || id === null) return;
        
this.residenceservice.deleteresidence(id).subscribe(()=>{

this.ngOnInit()
    });

  }}
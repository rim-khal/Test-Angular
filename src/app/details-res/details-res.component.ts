import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ResidenceService } from '../services/residence.service';

@Component({
  selector: 'app-details-res',
  templateUrl: './details-res.component.html',
  styleUrls: ['./details-res.component.css'] 
})
export class DetailsResComponent implements OnInit {

  item: any = null;
  id!: number;

  constructor(
    private service: ResidenceService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    console.log('ID =', this.id);

    this.service.getresidence(this.id).subscribe({
      next: (data: any) => {
       
        this.item = data?.residence ?? data;
      },
      error: (err: any) => console.log(err)
    });
  }
}
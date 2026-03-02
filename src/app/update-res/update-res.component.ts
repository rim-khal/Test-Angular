import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ResidenceService } from '../services/residence.service';

@Component({
  selector: 'app-update-res',
  templateUrl: './update-res.component.html',
  styleUrls: ['./update-res.component.css']
})
export class UpdateResComponent implements OnInit {

  id!: number;
  resform!: FormGroup;

  constructor(
    private service: ResidenceService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));

    // init form
    this.resform = new FormGroup({
      name: new FormControl('', [
        Validators.required,
        Validators.maxLength(10),
        Validators.pattern('^[A-Z][A-Za-z]*$')
      ]),
      address: new FormControl('', [
        Validators.required,
        Validators.minLength(10)
      ]),
      image: new FormControl('', Validators.required),
      status: new FormControl('', [
        Validators.required,
        Validators.pattern('^en-attente$')
      ]),
      updated_at: new FormControl(new Date(), Validators.required)
    });

    // load old data
    this.service.getresidence(this.id).subscribe({
      next: (data: any) => {
        const item = data?.residence ?? data; // adapte selon ton API
        this.resform.patchValue({
          name: item.name,
          address: item.address,
          image: item.image,
          status: item.status,
          updated_at: new Date()
        });
      },
      error: (err) => console.log(err)
    });
  }

  update(): void {
    if (this.resform.invalid) {
      this.resform.markAllAsTouched();
      return;
    }

    this.service.updateresidence(this.id, this.resform.value).subscribe({
      next: () => {
        console.log('updated!');
        this.router.navigate(['/list']);
      },
      error: (err) => console.log(err)
    });
  }
}
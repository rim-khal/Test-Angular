import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ResidenceService } from '../services/residence.service';

@Component({
  selector: 'app-add-res',
  templateUrl: './add-res.component.html',
  styleUrls: ['./add-res.component.css'] 
})
export class AddResComponent implements OnInit {

  resform!: FormGroup;

  categorie: string[] = ['sante', 'sport', 'education'];

  constructor(
    private resservice: ResidenceService,
    private router: Router
  ) {}

  ngOnInit(): void {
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

      created_at: new FormControl(new Date(), Validators.required),
      updated_at: new FormControl(new Date(), Validators.required),

      status: new FormControl('', [
        Validators.required,
        Validators.pattern('^en-attente$') 
      ])
    });
  }

  add(): void {
    if (this.resform.invalid) {
      this.resform.markAllAsTouched();
      return;
    }

    this.resservice.CreatetResidence(this.resform.value).subscribe({
      next: () => {
        console.log('added!!!');
        this.router.navigate(['/list']);
      },
      error: (err) => console.log(err)
    });
  }
}
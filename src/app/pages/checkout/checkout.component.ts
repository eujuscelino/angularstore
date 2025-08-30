import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-checkout',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent {
  formularioCheckout: FormGroup;

  constructor(private fb: FormBuilder) {
    this.formularioCheckout = this.fb.group({
      nomeCompleto: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      endereco: ['', Validators.required],
    });
  }

  finalizarCompra() {
    if (this.formularioCheckout.valid) {
      alert('Compra finalizada com sucesso!');
      this.formularioCheckout.reset();
    }
  }
}

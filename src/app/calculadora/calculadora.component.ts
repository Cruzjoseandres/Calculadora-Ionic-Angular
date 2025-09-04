import { Component, OnInit } from '@angular/core';
import { IonContent,IonGrid, IonRow, IonCol, IonInput } from "@ionic/angular/standalone";
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  templateUrl: './calculadora.component.html',
  styleUrls: ['./calculadora.component.scss'],
  imports: [IonInput, IonContent, IonGrid, IonRow, IonCol, FormsModule, ReactiveFormsModule],
})
export class CalculadoraComponent  implements OnInit {
  numero = new FormControl(0, Validators.required)
  operacion: string = '';

  ngOnInit() {}
  

  setNumero (valor: number){
    this.numero.setValue(valor);
  }

  setOperation (operacion: string){
    this.operacion = operacion;
  }

  resultado(){
    console.log(this.numero.value);
  }

}

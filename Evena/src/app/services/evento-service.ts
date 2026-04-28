import { Injectable } from '@angular/core';
import { Evento } from '../model/evento';

@Injectable({
  providedIn: 'root',
})
export class EventoService {
  // A ÚNICA LISTA QUE VOCÊ VAI PRECISAR MANTER:
  private listaEventos: Evento[] = [
    {
      id: 1, 
      titulo: 'Evento de Marketing Digital', 
      data: '24 de fev - 20:00', 
      local: 'Av. Paulista, SP', 
      preco: 0, 
      imagem: 'evento4.webp', 
      lat: -23.5611, 
      lng: -46.6559
    },
    {
      id: 6, 
      titulo: 'Jão - SUPERTURNÊ', 
      data: '15 de jan - 20:45', 
      local: 'Allianz Parque, SP', 
      preco: 150.00, 
      imagem: 'https://bhdetalhes.com/wp-content/uploads/2024/02/Jao-superturne.jpg', 
      lat: -23.5273, 
      lng: -46.6785
    }
    // Adicione os outros aqui...
  ];

  constructor() { }

  // Função para retornar a lista completa
  getEventos(): Evento[] {
    return this.listaEventos;
  }
}

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importante para funcionalidades básicas
import { EventoService } from '../../services/evento-service'; // Ajuste o caminho se necessário
import { Evento } from '../../model/evento';
import { CardEvento } from '../../shared/components/card-evento/card-evento';

@Component({
  selector: 'app-all-events',
  standalone: true,
  imports: [
    CommonModule, 
    CardEvento // <--- Adicione o componente do card aqui para o HTML reconhecer a tag <app-card-evento>
  ],
  templateUrl: './all-events.html',
  styleUrl: './all-events.css'
})
export class AllEvents implements OnInit {
  // O nome da variável aqui deve ser IGUAL ao que você colocou no HTML (listaTotal)
  listaTotal: Evento[] = []; 

  constructor(private eventoService: EventoService) {}

  ngOnInit(): void {
    // Busca os dados do serviço
    this.listaTotal = this.eventoService.getEventos();
  }
}
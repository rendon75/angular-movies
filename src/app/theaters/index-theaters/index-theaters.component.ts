import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { TheatersService } from '../theaters.service';
import { CRUD_SERVICE_TOKEN } from '../../shared/providers/providers';
import { IndexActorsComponent } from "../../actors/index-actors/index-actors.component";
import { IndexEntitiesComponent } from "../../shared/components/index-entities/index-entities.component";

@Component({
  selector: 'app-index-theaters',
  standalone: true,
  imports: [MatIconModule, MatButtonModule, RouterLink, IndexActorsComponent, IndexEntitiesComponent],
  templateUrl: './index-theaters.component.html',
  styleUrl: './index-theaters.component.css',
  providers: [
    { provide: CRUD_SERVICE_TOKEN, useClass: TheatersService }
  ]
})
export class IndexTheatersComponent {

}

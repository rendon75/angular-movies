import { Component, inject } from '@angular/core';
import { ActorsFormComponent } from "../actors-form/actors-form.component";
import { CreateEntityComponent } from "../../shared/components/create-entity/create-entity.component";
import { CRUD_SERVICE_TOKEN } from '../../shared/providers/providers';
import { ActorsService } from '../actors.service';

@Component({
  selector: 'app-create-actor',
  standalone: true,
  imports: [CreateEntityComponent],
  templateUrl: './create-actor.component.html',
  styleUrl: './create-actor.component.css',
  providers: [
    {provide: CRUD_SERVICE_TOKEN, useClass: ActorsService}
  ]
})
export class CreateActorComponent {

  actorsForm = ActorsFormComponent;

}

import { AfterViewInit, Component, ComponentRef, inject, Input, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { LoadingComponent } from "../loading/loading.component";
import { DisplayErrorsComponent } from "../display-errors/display-errors.component";
import { CdkDragPlaceholder } from "@angular/cdk/drag-drop";
import { ICRUDService } from '../../interfaces/ICRUDService';
import { CRUD_SERVICE_TOKEN } from '../../providers/providers';
import { Router } from '@angular/router';
import { extractErrors } from '../../functions/extractErrors';

@Component({
  selector: 'app-edit-entity',
  standalone: true,
  imports: [LoadingComponent, DisplayErrorsComponent],
  templateUrl: './edit-entity.component.html',
  styleUrl: './edit-entity.component.css'
})
export class EditEntityComponent<TDTO, TCreationDTO> implements OnInit {

  loading: boolean = true;
  errors: string[] = [];
  CRUDService = inject(CRUD_SERVICE_TOKEN) as ICRUDService<TDTO, TCreationDTO>;

  @Input({required: true})
  id!: number;

  @Input({required: true})
  title!: string;

  @Input({required: true})
  formComponent: any;

  @Input({required: true})
  indexRoute!: string;

  @ViewChild("contentForm", {read: ViewContainerRef})
  contentForm!: ViewContainerRef;
  private componentRef!: ComponentRef<any>;
  router = inject(Router);

  ngOnInit(): void {
    this.CRUDService.getById(this.id).subscribe({
      next: (model) => {
        this.loadComponent(model);
      },
      error: (err) => {
        this.loading = false;
        this.errors = ["Error loading the entity."];
      }
    });

  }

  loadComponent(model: TDTO) {
    if (this.contentForm){
      this.componentRef = this.contentForm.createComponent(this.formComponent);
      this.componentRef.instance.model = model;
      this.componentRef.instance.postForm.subscribe((model: TCreationDTO) => {
        this.saveChanges(model);
      });

      this.loading = false;
    }
  }

  saveChanges(entity: TCreationDTO) {
    this.CRUDService.update(this.id, entity).subscribe({
      next: () => {
        this.router.navigate([this.indexRoute]);
      },
      error: (err) => {
        const errors = extractErrors(err);
        this.errors = errors;
      }
    })
  }
}

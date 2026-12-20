import { Component, inject, Input, numberAttribute, OnInit } from '@angular/core';
import { MoviesService } from '../movies.service';
import { MovieDTO } from '../movies.models';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { MatChipsModule } from '@angular/material/chips';
import { RouterLink } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { MapComponent } from '../../shared/components/map/map.component';
import { Coordinate } from '../../shared/components/map/coordinate.model';

@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [LoadingComponent, MatChipsModule, RouterLink, MapComponent],
  templateUrl: './movie-details.component.html',
  styleUrl: './movie-details.component.css'
})
export class MovieDetailsComponent implements OnInit {

  @Input({ transform: numberAttribute})
  id!: number;
  santizer = inject(DomSanitizer);
  trailerUrl!: SafeResourceUrl;
  movie!: MovieDTO;
  moviesService = inject(MoviesService);
  coordinates: Coordinate[] = [];

  constructor() { }

  ngOnInit(): void {
    this.moviesService.getById(this.id)
      .subscribe(movie => {
        this.movie = movie;
        this.movie.releaseDate = new Date(this.movie.releaseDate);
        this.trailerUrl = this.transformYoutubeURLToEmbed(this.movie.trailer);
        if (this.movie.theaters) {
          this.coordinates = this.movie.theaters.map(theater => {
            return <Coordinate>{ latitude: theater.latitude, longitude: theater.longitude, name: theater.name };
          });
        }
        
      });
  }

  transformYoutubeURLToEmbed(url: string): SafeResourceUrl | string {
    if (!url) {
      return '';
    }

    let videoId = url.split('v=')[1];
    const ampersandPosition = videoId.indexOf('&');
    if (ampersandPosition !== -1) {
      videoId = videoId.substring(0, ampersandPosition);
    }

    return this.santizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${videoId}`);
  }

}

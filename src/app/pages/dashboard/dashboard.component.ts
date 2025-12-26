import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CoursesService } from '../../services/courses.service';
import { ProgressService } from '../../services/progress.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  modules: any[] = [];
  stats = {
    coursesStarted: 0,
    coursesCompleted: 0,
    averageCompletion: 0,
    badgesEarned: 0
  };

  constructor(
    private coursesService: CoursesService,
    private progressService: ProgressService
  ) {}

  ngOnInit() {
    this.loadModules();
    this.loadStats();
  }

  loadModules() {
    this.coursesService.getModules().subscribe(
      (response: any) => {
        if (response.success) {
          this.modules = response.data;
          console.log('Módulos cargados:', this.modules);
        }
      },
      (error: any) => {
        console.error('Error obteniendo módulos:', error);
      }
    );
  }

  loadStats() {
    this.progressService.getStats().subscribe(
      (response: any) => {
        if (response.success) {
          this.stats = response.data;
          console.log('Estadísticas cargadas:', this.stats);
        }
      },
      (error: any) => {
        console.error('Error obteniendo estadísticas:', error);
      }
    );
  }
}

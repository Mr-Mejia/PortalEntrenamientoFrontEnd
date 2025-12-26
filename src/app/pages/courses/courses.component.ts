import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CoursesService } from '../../services/courses.service';
import { ProgressService } from '../../services/progress.service';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent implements OnInit {
  moduleId: number = 0;
  moduleName = '';
  moduleDescription = '';
  courses: any[] = [];
  userProgress: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private coursesService: CoursesService,
    private progressService: ProgressService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.moduleId = +params['moduleId'];
      this.loadCourses();
      this.loadProgress();
    });
  }

  loadCourses() {
    this.coursesService.getCoursesByModule(this.moduleId).subscribe(
      (response: any) => {
        if (response.success) {
          this.moduleName = response.module.name;
          this.moduleDescription = response.module.description;
          this.courses = response.courses;
        }
      },
      (error: any) => {
        console.error('Error al obtener cursos:', error);
      }
    );
  }

  loadProgress() {
    this.progressService.getUserProgress().subscribe(
      (response: any) => {
        if (response.success) {
          this.userProgress = response.data;
        }
      },
      (error: any) => {
        console.error('Error al obtener progreso:', error);
      }
    );
  }

  startCourse(courseId: number) {
    this.progressService.startCourse(courseId).subscribe(
      (response: any) => {
        if (response.success) {
          this.loadProgress();
        }
      },
      (error: any) => {
        console.error('Error al iniciar curso:', error);
      }
    );
  }

  completeCourse(courseId: number) {
    if (confirm('¿Estás seguro de marcar este curso como completado?')) {
      this.progressService.completeCourse(courseId).subscribe(
        (response: any) => {
          if (response.success) {
            alert('¡Felicidades! Completaste el curso y ganaste una insignia 🏅');
            this.loadProgress();
          }
        },
        (error: any) => {
          console.error('Error al completar curso:', error);
        }
      );
    }
  }

  isCourseStarted(courseId: number): boolean {
    return this.userProgress.some(p => p.course_id === courseId && p.status === 'in_progress');
  }

  isCourseCompleted(courseId: number): boolean {
    return this.userProgress.some(p => p.course_id === courseId && p.status === 'completed');
  }

  getProgressPercentage(courseId: number): number {
    const progress = this.userProgress.find(p => p.course_id === courseId);
    return progress ? progress.completion_percentage : 0;
  }
}

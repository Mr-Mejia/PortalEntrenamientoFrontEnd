import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Course {
  id: string;
  title: string;
  description: string;
  moduleId: string;
  instructor: string;
  duration_hours: number;
  level: string;
  thumbnail?: string;
  createdAt?: Date;
}

export interface Module {
  id: string;
  name: string;
  description: string;
  icon?: string;
  courseCount?: number;
  courses?: Course[];
}

export interface CoursesResponse {
  success: boolean;
  data: Course[] | Course;
  message?: string;
}

export interface ModulesResponse {
  success: boolean;
  data: Module[] | Module;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CoursesService {
  private apiUrl = '/api';

  constructor(private http: HttpClient) {}

  // ============= COURSES ENDPOINTS =============

  /**
   * Obtener todos los cursos
   */
  getCourses(): Observable<CoursesResponse> {
    return this.http.get<CoursesResponse>(`${this.apiUrl}/courses`);
  }

  /**
   * Obtener curso por ID
   */
  getCourseById(id: string): Observable<CoursesResponse> {
    return this.http.get<CoursesResponse>(`${this.apiUrl}/courses/${id}`);
  }

  /**
   * Obtener cursos por módulo
   */
  getCoursesByModule(moduleId: number): Observable<CoursesResponse> {
    return this.http.get<CoursesResponse>(`${this.apiUrl}/courses?moduleId=${moduleId}`);
  }

  /**
   * Crear nuevo curso (Admin)
   */
  createCourse(course: Partial<Course>): Observable<CoursesResponse> {
    return this.http.post<CoursesResponse>(`${this.apiUrl}/courses`, course);
  }

  /**
   * Actualizar curso (Admin)
   */
  updateCourse(id: string, course: Partial<Course>): Observable<CoursesResponse> {
    return this.http.put<CoursesResponse>(`${this.apiUrl}/courses/${id}`, course);
  }

  /**
   * Eliminar curso (Admin)
   */
  deleteCourse(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/courses/${id}`);
  }

  // ============= MODULES ENDPOINTS =============

  /**
   * Obtener todos los módulos
   */
  getModules(): Observable<ModulesResponse> {
    return this.http.get<ModulesResponse>(`${this.apiUrl}/modules`);
  }

  /**
   * Obtener módulo por ID con sus cursos
   */
  getModuleById(id: string): Observable<ModulesResponse> {
    return this.http.get<ModulesResponse>(`${this.apiUrl}/modules/${id}`);
  }

  /**
   * Crear nuevo módulo (Admin)
   */
  createModule(module: Partial<Module>): Observable<ModulesResponse> {
    return this.http.post<ModulesResponse>(`${this.apiUrl}/modules`, module);
  }

  /**
   * Actualizar módulo (Admin)
   */
  updateModule(id: string, module: Partial<Module>): Observable<ModulesResponse> {
    return this.http.put<ModulesResponse>(`${this.apiUrl}/modules/${id}`, module);
  }

  /**
   * Eliminar módulo (Admin)
   */
  deleteModule(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/modules/${id}`);
  }

  // ============= UTILITY METHODS =============

  /**
   * Buscar cursos por texto
   */
  searchCourses(query: string): Observable<CoursesResponse> {
    return this.http.get<CoursesResponse>(`${this.apiUrl}/courses/search?q=${query}`);
  }

  /**
   * Obtener cursos recomendados
   */
  getRecommendedCourses(): Observable<CoursesResponse> {
    return this.http.get<CoursesResponse>(`${this.apiUrl}/courses/recommended`);
  }
}

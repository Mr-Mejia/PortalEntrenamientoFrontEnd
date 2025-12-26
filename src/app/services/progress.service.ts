import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ProgressStats {
  coursesStarted: number;
  coursesCompleted: number;
  averageCompletion: number;
  badgesEarned: number;
}

export interface CourseProgress {
  courseId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  completion_percentage: number;
  started_at?: Date;
  completed_at?: Date;
}

export interface ProgressResponse {
  success: boolean;
  data?: any;
  message?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ProgressService {
  private apiUrl = '/api/progress';

  constructor(private http: HttpClient) {}

  // ============= PROGRESS ENDPOINTS =============

  /**
   * Obtener progreso general del usuario
   */
  getUserProgress(): Observable<ProgressResponse> {
    return this.http.get<ProgressResponse>(`${this.apiUrl}/user`);
  }

  /**
   * Obtener estadísticas del usuario (dashboard)
   */
  getStats(): Observable<ProgressResponse> {
    return this.http.get<ProgressResponse>(`${this.apiUrl}/stats`);
  }

  /**
   * Obtener progreso de un curso específico
   */
  getCourseProgress(courseId: string): Observable<ProgressResponse> {
    return this.http.get<ProgressResponse>(`${this.apiUrl}/courses/${courseId}`);
  }

  /**
   * Iniciar un curso
   */
  startCourse(courseId: number): Observable<ProgressResponse> {
    return this.http.post<ProgressResponse>(
      `${this.apiUrl}/courses/${courseId}/start`,
      {}
    );
  }

  /**
   * Marcar curso como completado
   */
  completeCourse(courseId: number): Observable<ProgressResponse> {
    return this.http.post<ProgressResponse>(
      `${this.apiUrl}/courses/${courseId}/complete`,
      {}
    );
  }

  /**
   * Actualizar progreso de un curso (porcentaje)
   */
  updateCourseProgress(courseId: string, percentage: number): Observable<ProgressResponse> {
    return this.http.put<ProgressResponse>(
      `${this.apiUrl}/courses/${courseId}`,
      { completion_percentage: percentage }
    );
  }

  // ============= BADGES ENDPOINTS =============

  /**
   * Obtener insignias del usuario
   */
  getBadges(): Observable<ProgressResponse> {
    return this.http.get<ProgressResponse>(`${this.apiUrl}/badges`);
  }

  /**
   * Obtener insignias disponibles
   */
  getAllBadges(): Observable<ProgressResponse> {
    return this.http.get<ProgressResponse>(`${this.apiUrl}/badges/available`);
  }

  /**
   * Obtener una insignia específica
   */
  getBadgeById(badgeId: string): Observable<ProgressResponse> {
    return this.http.get<ProgressResponse>(`${this.apiUrl}/badges/${badgeId}`);
  }

  // ============= LEADERBOARD ENDPOINTS =============

  /**
   * Obtener ranking de usuarios
   */
  getLeaderboard(): Observable<ProgressResponse> {
    return this.http.get<ProgressResponse>(`${this.apiUrl}/leaderboard`);
  }

  /**
   * Obtener posición del usuario en el ranking
   */
  getUserRanking(): Observable<ProgressResponse> {
    return this.http.get<ProgressResponse>(`${this.apiUrl}/leaderboard/user`);
  }

  // ============= UTILITY METHODS =============

  /**
   * Verificar si un curso está completado
   */
  isCourseCompleted(courseId: string): Observable<ProgressResponse> {
    return this.http.get<ProgressResponse>(`${this.apiUrl}/courses/${courseId}/status`);
  }

  /**
   * Obtener resumen de progreso
   */
  getProgressSummary(): Observable<ProgressResponse> {
    return this.http.get<ProgressResponse>(`${this.apiUrl}/summary`);
  }
}

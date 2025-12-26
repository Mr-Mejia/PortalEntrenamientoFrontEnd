import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { ProgressService } from '../../services/progress.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="profile-container">
      <h1>👤 Mi Perfil</h1>

      <div class="profile-header">
        <div class="profile-card">
          <h2>{{ user?.username }}</h2>
          <p class="email">{{ user?.email }}</p>
          <span class="role-badge">{{ user?.role | uppercase }}</span>
        </div>
      </div>

      <div class="profile-content">
        <div class="section">
          <h3>🏅 Insignias Ganadas</h3>
          <div *ngIf="badges.length === 0" class="empty-message">
            No has ganado insignias aún. ¡Completa cursos para ganarlas!
          </div>
          <div class="badges-grid">
            <div *ngFor="let badge of badges" class="badge-item">
              <div class="badge-icon">{{ badge.badge_icon }}</div>
              <h4>{{ badge.badge_name }}</h4>
              <p class="badge-course">{{ badge.course_title }}</p>
              <p class="badge-date">{{ badge.earned_at | date:'short' }}</p>
            </div>
          </div>
        </div>

        <div class="section">
          <h3>📊 Mi Progreso</h3>
          <div class="progress-stats">
            <div class="progress-item">
              <span class="label">Cursos Iniciados:</span>
              <span class="value">{{ stats.coursesStarted }}</span>
            </div>
            <div class="progress-item">
              <span class="label">Cursos Completados:</span>
              <span class="value">{{ stats.coursesCompleted }}</span>
            </div>
            <div class="progress-item">
              <span class="label">Progreso Promedio:</span>
              <span class="value">{{ stats.averageCompletion }}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-container {
      max-width: 1000px;
      margin: 0 auto;
    }
    h1 {
      color: white;
      margin-bottom: 2rem;
      text-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }
    .profile-header {
      margin-bottom: 2rem;
    }
    .profile-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    .profile-card h2 {
      margin: 0 0 0.5rem;
      color: #333;
    }
    .email {
      color: #666;
      margin: 0 0 1rem;
    }
    .role-badge {
      display: inline-block;
      background: #667eea;
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 500;
    }
    .profile-content {
      display: grid;
      gap: 2rem;
    }
    .section {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    .section h3 {
      margin: 0 0 1.5rem;
      color: #333;
      border-bottom: 2px solid #667eea;
      padding-bottom: 0.5rem;
    }
    .empty-message {
      text-align: center;
      color: #999;
      padding: 2rem;
    }
    .badges-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 1.5rem;
    }
    .badge-item {
      background: linear-gradient(135deg, #ffd89b 0%, #19547b 100%);
      padding: 1rem;
      border-radius: 8px;
      text-align: center;
      color: white;
      box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    }
    .badge-icon {
      font-size: 3rem;
      margin-bottom: 0.5rem;
    }
    .badge-item h4 {
      margin: 0.5rem 0;
      font-size: 0.95rem;
    }
    .badge-course {
      font-size: 0.85rem;
      opacity: 0.9;
      margin: 0.25rem 0;
    }
    .badge-date {
      font-size: 0.8rem;
      opacity: 0.8;
      margin: 0;
    }
    .progress-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
    }
    .progress-item {
      display: flex;
      justify-content: space-between;
      padding: 1rem;
      background: #f5f5f5;
      border-radius: 4px;
    }
    .label {
      font-weight: 500;
      color: #333;
    }
    .value {
      font-size: 1.5rem;
      font-weight: bold;
      color: #667eea;
    }
  `]
})
export class ProfileComponent implements OnInit {
  user: any;
  badges: any[] = [];
  stats = {
    coursesStarted: 0,
    coursesCompleted: 0,
    averageCompletion: 0,
    badgesEarned: 0
  };

  constructor(
    private authService: AuthService,
    private progressService: ProgressService
  ) {
    this.authService.currentUser.subscribe(user => {
      this.user = user;
    });
  }

  ngOnInit() {
    this.loadBadges();
    this.loadStats();
  }

  loadBadges() {
    this.progressService.getBadges().subscribe(
      (response) => {
        if (response.success) {
          this.badges = response.data;
        }
      }
    );
  }

  loadStats() {
    this.progressService.getStats().subscribe(
      (response) => {
        if (response.success) {
          this.stats = response.data;
        }
      }
    );
  }
}

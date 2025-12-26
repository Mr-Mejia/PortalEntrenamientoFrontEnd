import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-container">
      <h1>⚙️ Panel de Administración</h1>

      <div class="admin-tabs">
        <button [class.active]="activeTab === 'stats'" (click)="activeTab = 'stats'" class="tab-btn">
          📊 Estadísticas
        </button>
        <button [class.active]="activeTab === 'courses'" (click)="activeTab = 'courses'" class="tab-btn">
          📚 Gestionar Cursos
        </button>
        <button [class.active]="activeTab === 'users'" (click)="activeTab = 'users'" class="tab-btn">
          👥 Usuarios
        </button>
      </div>

      <!-- Estadísticas -->
      <div *ngIf="activeTab === 'stats'" class="tab-content">
        <div class="stats-grid">
          <div class="stat-card">
            <h3>Total de Usuarios</h3>
            <div class="stat-number">{{ adminStats.totalUsers }}</div>
          </div>
          <div class="stat-card">
            <h3>Total de Cursos</h3>
            <div class="stat-number">{{ adminStats.totalCourses }}</div>
          </div>
          <div class="stat-card">
            <h3>Total de Módulos</h3>
            <div class="stat-number">{{ adminStats.totalModules }}</div>
          </div>
          <div class="stat-card">
            <h3>Cursos Completados</h3>
            <div class="stat-number">{{ adminStats.coursesCompleted }}</div>
          </div>
        </div>
      </div>

      <!-- Gestión de Cursos -->
      <div *ngIf="activeTab === 'courses'" class="tab-content">
        <div class="form-section">
          <h3>Crear Nuevo Curso</h3>
          <div class="form-group">
            <label>Módulo</label>
            <select [(ngModel)]="newCourse.module_id" class="input">
              <option>Seleccionar módulo...</option>
              <option value="1">Fullstack</option>
              <option value="2">APIs e Integraciones</option>
              <option value="3">Cloud</option>
              <option value="4">Data Engineer</option>
            </select>
          </div>
          <div class="form-group">
            <label>Título</label>
            <input [(ngModel)]="newCourse.title" class="input" placeholder="Título del curso" />
          </div>
          <div class="form-group">
            <label>Descripción</label>
            <textarea [(ngModel)]="newCourse.description" class="input" placeholder="Descripción..."></textarea>
          </div>
          <div class="form-group">
            <label>Duración (horas)</label>
            <input type="number" [(ngModel)]="newCourse.duration_hours" class="input" />
          </div>
          <div class="form-group">
            <label>Nivel</label>
            <select [(ngModel)]="newCourse.level" class="input">
              <option>Principiante</option>
              <option>Intermedio</option>
              <option>Avanzado</option>
            </select>
          </div>
          <button (click)="createCourse()" class="btn btn-primary">Crear Curso</button>
        </div>
      </div>

      <!-- Usuarios -->
      <div *ngIf="activeTab === 'users'" class="tab-content">
        <table class="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Usuario</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Fecha de Registro</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let user of users">
              <td>{{ user.id }}</td>
              <td>{{ user.username }}</td>
              <td>{{ user.email }}</td>
              <td>{{ user.role }}</td>
              <td>{{ user.created_at | date:'short' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .admin-container {
      max-width: 1200px;
      margin: 0 auto;
    }
    h1 {
      color: white;
      margin-bottom: 2rem;
      text-shadow: 0 2px 4px rgba(0,0,0,0.2);
    }
    .admin-tabs {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
      border-bottom: 2px solid rgba(255,255,255,0.2);
    }
    .tab-btn {
      background: rgba(255,255,255,0.1);
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 4px 4px 0 0;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.3s;
    }
    .tab-btn:hover {
      background: rgba(255,255,255,0.2);
    }
    .tab-btn.active {
      background: white;
      color: #667eea;
    }
    .tab-content {
      background: white;
      padding: 2rem;
      border-radius: 0 4px 4px 4px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 1.5rem;
    }
    .stat-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.5rem;
      border-radius: 8px;
      text-align: center;
    }
    .stat-card h3 {
      margin: 0 0 1rem;
    }
    .stat-number {
      font-size: 2.5rem;
      font-weight: bold;
    }
    .form-section h3 {
      color: #333;
      margin-bottom: 1rem;
    }
    .form-group {
      margin-bottom: 1rem;
    }
    label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #333;
    }
    .input {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      font-family: inherit;
      box-sizing: border-box;
    }
    .input:focus {
      outline: none;
      border-color: #667eea;
    }
    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.3s;
    }
    .btn-primary {
      background: #667eea;
      color: white;
    }
    .btn-primary:hover {
      background: #5568d3;
    }
    .users-table {
      width: 100%;
      border-collapse: collapse;
    }
    .users-table thead {
      background: #f5f5f5;
    }
    .users-table th,
    .users-table td {
      padding: 1rem;
      text-align: left;
      border-bottom: 1px solid #eee;
    }
    .users-table th {
      font-weight: 600;
      color: #333;
    }
    .users-table tbody tr:hover {
      background: #f9f9f9;
    }
  `]
})
export class AdminComponent implements OnInit {
  activeTab = 'stats';
  adminStats = {
    totalUsers: 0,
    totalCourses: 0,
    totalModules: 0,
    coursesCompleted: 0
  };
  users: any[] = [];
  newCourse = {
    module_id: '',
    title: '',
    description: '',
    duration_hours: 0,
    level: 'Principiante'
  };

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadStats();
    this.loadUsers();
  }

  loadStats() {
    this.http.get<any>('/api/admin/stats').subscribe(
      (response) => {
        if (response.success) {
          this.adminStats = response.data;
        }
      }
    );
  }

  loadUsers() {
    this.http.get<any>('/api/admin/users').subscribe(
      (response) => {
        if (response.success) {
          this.users = response.data;
        }
      }
    );
  }

  createCourse() {
    this.http.post<any>('/api/admin/courses', this.newCourse).subscribe(
      (response) => {
        if (response.success) {
          alert('Curso creado exitosamente');
          this.newCourse = { module_id: '', title: '', description: '', duration_hours: 0, level: 'Principiante' };
          this.loadStats();
        }
      }
    );
  }
}

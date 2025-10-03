import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  standalone: false,
})
export class DashboardComponent implements OnInit {
  role: string | null = '';
  artikuj: any[] = [];
  filteredArtikuj: any[] = [];
  searchText: string = '';

  showAddForm = false;
  newArtikull: any = {};

  showEditForm = false;
  selectedArtikull: any = {};

  constructor(public authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.role = this.authService.getRole();
    this.loadArtikuj();
  }

  logout() {
    this.authService.logout();
  }

  loadArtikuj() {
    this.authService.getArtikuj().subscribe({
      next: (data) => {
        this.artikuj = data;
        this.filteredArtikuj = data;
      },
      error: (err) => console.error('Error fetching artikuj', err),
    });
  }

  filterArtikuj() {
    const search = this.searchText.toLowerCase();
    this.filteredArtikuj = this.artikuj.filter((a) =>
      a.emertimi.toLowerCase().includes(search)
    );
  }

  // ------------------ ADD ------------------
  openAddForm() {
    this.newArtikull = {
      tipi: 'Ushqimore',      // default value
      lloj: 'Vendi',           // default radio selection
      kaTvsh: false,
      emertimi: '',
      njesia: '',
      dataSkadences: '',
      cmimi: null,
      barkod: '',
    };
    this.showAddForm = true;
  }

  closeAddForm() {
    this.showAddForm = false;
  }

  addArtikull() {
    if (this.newArtikull.cmimi === null || isNaN(this.newArtikull.cmimi)) {
      alert('Cmimi must be a number!');
      return;
    }
    this.authService.addArtikull(this.newArtikull).subscribe({
      next: () => {
        this.showAddForm = false;
        this.loadArtikuj();
      },
      error: (err) => console.error('Error adding artikull', err),
    });
  }

  // ------------------ EDIT ------------------
  openEditForm(art: any) {
    this.selectedArtikull = { ...art }; // clone object
    this.showEditForm = true;
  }

  closeEditForm() {
    this.showEditForm = false;
    this.selectedArtikull = {};
  }

  updateArtikull() {
    if (this.selectedArtikull.cmimi === null || isNaN(this.selectedArtikull.cmimi)) {
      alert('Cmimi must be a number!');
      return;
    }
    this.authService.updateArtikull(this.selectedArtikull.id, this.selectedArtikull).subscribe({
      next: () => {
        this.showEditForm = false;
        this.loadArtikuj();
      },
      error: (err) => console.error('Error updating artikull', err),
    });
  }

  // ------------------ DELETE ------------------
  deleteArtikull(id: number) {
    if (!confirm('Are you sure you want to delete this artikull?')) return;
    this.authService.deleteArtikull(id).subscribe({
      next: () => this.loadArtikuj(),
      error: (err) => console.error('Error deleting artikull', err),
    });
  }

  // ------------------ INPUT VALIDATION ------------------
  preventInvalidNumber(event: KeyboardEvent) {
    const allowedKeys = [
      'Backspace',
      'Tab',
      'ArrowLeft',
      'ArrowRight',
      'Delete',
      'Enter',
    ];
    if (allowedKeys.includes(event.key)) return;

    const input = event.target as HTMLInputElement;

    // Prevent multiple dots
    if (event.key === '.' && input.value.includes('.')) {
      event.preventDefault();
      return;
    }

    // Only digits allowed
    if (!/[\d]/.test(event.key)) {
      event.preventDefault();
    }
  }
}

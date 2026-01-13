import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { interval, Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { HistoriqueConversion } from './models/historique-conversion.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit, OnDestroy {
  private sub!: Subscription;
  taux = 1.1;
  mode: 'EUR' | 'USD' = 'EUR';
  montant = 0;
  tauxForceActif = false;
  tauxForce: number | null = null;
  messageInfo: string | null = null;
  historique: HistoriqueConversion[] = [];

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.sub = interval(3000).subscribe(() => {
      const delta = this.randomDelta(-0.05, 0.05);
      this.taux = this.taux + delta;

      this.verifierTauxForce();
    });
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  private randomDelta(min: number, max: number): number {
    return Math.random() * (max - min) + min;
  }

  get montantConverti(): number {
    if (this.mode === 'EUR') {
      return this.montant * this.tauxActif;
    }
    return this.tauxActif === 0 ? 0 : this.montant / this.tauxActif;
  }

  get deviseEntree(): string {
    return this.mode;
  }

  get deviseSortie(): string {
    return this.mode === 'EUR' ? 'USD' : 'EUR';
  }

  switchMode(newMode: 'EUR' | 'USD'): void {
    if (newMode === this.mode) return;
    const currentOutput = this.montantConverti;
    this.montant = currentOutput;
    this.mode = newMode;
    this.ajouterHistorique();
  }

  get tauxActif(): number {
    if (this.tauxForceActif && this.tauxForce != null) {
      return this.tauxForce;
    }
    return this.taux;
  }

  verifierTauxForce(): void {
    if (!this.tauxForceActif || this.tauxForce == null) {
      return;
    }

    const ecart = Math.abs(this.tauxForce - this.taux) / this.taux;

    if (ecart > 0.02) {
      this.tauxForceActif = false;
      this.messageInfo = 'Le taux forcé a été désactivé car l’écart dépasse 2 %.';
      setTimeout(() => {
        this.messageInfo = null;
        this.cdr.detectChanges();
      }, 3000);
    }
  }

  ajouterHistorique(): void {
    const tauxReel = this.taux;
    const tauxForce = this.tauxForceActif ? this.tauxForce : null;

    const entree = `${this.montant} ${this.mode}`;
    const sortie = `${this.montantConverti} ${this.deviseSortie}`;

    const ligne: HistoriqueConversion = {
      tauxReel,
      tauxForce,
      entree,
      sortie
    };

    this.historique.unshift(ligne);

    if (this.historique.length > 5) {
      this.historique.pop();
    }
  }
}

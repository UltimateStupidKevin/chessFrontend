import { Injectable, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard {
  private auth = inject(AuthService);
  private router = inject(Router);

  canActivate: CanActivateFn = () => {
    const user = this.auth.user();
    if (!user) {

      this.router.navigate(['/login']);
      return false;
    }
    return true;
  };
}

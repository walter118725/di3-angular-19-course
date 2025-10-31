import { Directive, Input, TemplateRef, ViewContainerRef, OnInit, inject } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { UserRole } from '../../../../backend';

@Directive({
  selector: '[appRoleAccess]',
})
export class RoleAccessDirective implements OnInit {
  @Input() appRoleAccess: UserRole[] = [];

  private authService = inject(AuthService);
  private templateRef = inject(TemplateRef<any>);
  private viewContainer = inject(ViewContainerRef);

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.viewContainer.clear();

      if (user && this.hasRequiredRole(user.roles)) {
        this.viewContainer.createEmbeddedView(this.templateRef);
      }
    });
  }

  private hasRequiredRole(userRoles: UserRole[]): boolean {
    if (!this.appRoleAccess || this.appRoleAccess.length === 0) {
      return true;
    }

    return this.appRoleAccess.some(role => userRoles.includes(role));
  }
}

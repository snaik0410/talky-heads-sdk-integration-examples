import { Component } from "@angular/core";
import { AvatarWidgetComponent } from "./avatar-widget/avatar-widget.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [AvatarWidgetComponent],
  template: `
    <main>
      <h1>Welcome to the Angular Avatar App</h1>
      <app-avatar-widget avatarId="Barbara" />
    </main>
  `,
})
export class AppComponent {}

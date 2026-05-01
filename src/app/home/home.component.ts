import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <div class="container">
      <h1>Home Page</h1>
      <p>This is the home page with scrollable content to test scroll restoration.</p>

      <!-- Anchor links for testing -->
      <nav>
        <ul>
          <li><a routerLink="/#section1">Go to Section 1</a></li>
          <li><a routerLink="/#section2">Go to Section 2</a></li>
          <li><a routerLink="/#section3">Go to Section 3</a></li>
        </ul>
      </nav>

      <!-- Long content to enable scrolling -->
      <div style="height: 200px;"></div>

      <div id="section1">
        <h2>Section 1</h2>
        <p>
          This is the first section. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
          nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
      </div>

      <div style="height: 500px;"></div>

      <div id="section2">
        <h2>Section 2</h2>
        <p>
          This is the second section. Duis aute irure dolor in reprehenderit in voluptate velit esse
          cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident,
          sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
      </div>

      <div style="height: 500px;"></div>

      <div id="section3">
        <h2>Section 3</h2>
        <p>
          This is the third section. Sed ut perspiciatis unde omnis iste natus error sit voluptatem
          accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
          veritatis et quasi architecto beatae vitae dicta sunt explicabo.
        </p>
      </div>

      <div style="height: 500px;"></div>

      <!-- Link to product page to test back/forward navigation -->
      <a routerLink="/product/123">Go to Product 123</a>
    </div>
  `,
})
export class HomeComponent {}

import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { ShopComponent } from './pages/shop.component';
import { LoginComponent } from './pages/login.component';
export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Rangreza Art Supply' },
  { path: 'shop', component: ShopComponent, title: 'Shop' },
  { path: 'category/:slug', component: ShopComponent },
  { path: 'login', component: LoginComponent },
  { path: 'about', loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent) },
  { path: 'blog', loadComponent: () => import('./features/blog/blog.component').then(m => m.BlogComponent) },
  { path: 'contact', loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent) },
  { path: 'faq', loadComponent: () => import('./features/faq/faq.component').then(m => m.FaqComponent) },
  { path: 'wishlist', loadComponent: () => import('./features/wishlist/wishlist.component').then(m => m.WishlistComponent) },
  { path: 'cart', loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent) },
  { path: 'checkout', loadComponent: () => import('./features/checkout/checkout.component').then(m => m.CheckoutComponent) },
  { path: 'search', loadComponent: () => import('./features/search/search.component').then(m => m.SearchComponent) },
  { path: 'product-detail', loadComponent: () => import('./features/product-detail/product-detail.component').then(m => m.ProductDetailComponent) },
  { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) },
  { path: 'profile', loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent) },
  { path: 'addresses', loadComponent: () => import('./features/addresses/addresses.component').then(m => m.AddressesComponent) },
  { path: 'orders', loadComponent: () => import('./features/orders/orders.component').then(m => m.OrdersComponent) },
  { path: 'order-detail', loadComponent: () => import('./features/order-detail/order-detail.component').then(m => m.OrderDetailComponent) },
  { path: 'forgot-password', loadComponent: () => import('./features/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent) },
  { path: 'register', loadComponent: () => import('./features/register/register.component').then(m => m.RegisterComponent) },
  { path: 'privacy', loadComponent: () => import('./features/privacy/privacy.component').then(m => m.PrivacyComponent) },
  { path: 'terms', loadComponent: () => import('./features/terms/terms.component').then(m => m.TermsComponent) },
  { path: 'shipping-returns', loadComponent: () => import('./features/shipping-returns/shipping-returns.component').then(m => m.ShippingReturnsComponent) },
  { path: '**', redirectTo: '' }
];

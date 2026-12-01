# Frontend feature matrix

Legend: **Working** means connected now, **Scaffolded** means route/page exists and is ready for implementation.

| Area | Features | Status |
|---|---|---|
| Storefront | Home, mega menu model, shop, categories, search, product detail | Home/shop working; remaining scaffolded |
| Customer | Login, register, forgot password, dashboard, profile, addresses | Login working; remaining scaffolded |
| Commerce | Cart, wishlist, checkout, order history, order detail | Local cart working; remaining scaffolded |
| Content | About, blog, FAQ, contact, privacy, terms, shipping/returns | Scaffolded |
| Cross-cutting | Responsive layout, auth interceptor, guards, error handling, loading, notifications, SEO | Interceptor exists; remainder planned |

## Implementation order
1. Dynamic categories and mega menu
2. Product list filters, sorting and pagination
3. Product detail and image gallery
4. Persistent cart and wishlist
5. Register/login/refresh token
6. Address and customer dashboard
7. Checkout, inventory reservation and order placement
8. Payment gateway
9. Admin catalog and order management
10. Tests, observability, CI/CD and AKS

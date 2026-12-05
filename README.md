Ecobazar Demo Vegetable Market

 Project overview :
This is a vegetable shop built with React and TypeScript. Visitors can browse vegetables and search the catalog. They can filter products and save favorites. They can also add products to a demo cart.

 How the app starts :
1. index.html provides the place where the app appears.
2. main.tsx starts React and sets up React Query.
3. App.tsx sets up navigation.
4. AppRoutes.tsx chooses the page that appears.

Run npm install and then npm run dev from the project folder Start Strapi separately to load live products.

 Pages and navigation :
The paths / and /shop show the full shop.

The path /products shows products loaded from Strapi.

The paths /header and /nav and /breadcrumb show parts of the interface by themselves.

The login and add user paths redirect to the shop There is no working login page.

Other paths also redirect to the shop.

 Parts of the shop :
EcobazarHeader.tsx contains search and favorites and the cart.

EcobazarNav.tsx contains the shop navigation.

EcobazarBreadcrumb.tsx shows where the visitor is in the shop.

EcobazarShop.tsx displays products and supports search and filters and sorting and favorites.

Product cards let visitors add products to favorites or the cart Products without stock are marked unavailable.

EcobazarFooter.tsx contains the footer area.

 Data and features :
 
useState : stores temporary information such as filter choices and form values.

Zustand : shares the cart and search and favorites across the app. This information stays while the app is open.

Routes : choose which page appears for each path.

useQuery : loads products from Strapi and keeps them cached for five minutes.

useEffect : loads products on the products page and updates the edit form when another product is selected.

localStorage : saves products added or edited or deleted through the local product controls.

Products and APIs :
useProducts.ts uses Axios to load products from Strapi It formats product names and prices and categories and images for the shop.

If Strapi is unavailable the main shop can show backup vegetables.

ProductsApi.tsx loads products for the products page and shows a loading message or an error and retry option.

The add and edit and delete controls change products in the browser They do not send changes to Strapi.

 Cart :
The cart shows products and quantities and the total Visitors can change quantities or remove products.
This is a demo cart It does not process payment or confirm a real order.

 Strapi and design :
Strapi is a separate project The shop uses it to read products Local product changes stay in the browser.

The product category relationship in Strapi currently points to the article model. It may need to point to the category model later.

The design uses Tailwind CSS. `index.css` loads Tailwind and `n and connected it to the filter state to fix the TypeScript error The TypeScript check passed after the change

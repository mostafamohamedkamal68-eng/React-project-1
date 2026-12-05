 React-project-1
React-project-1ript نجح بعد التعديل. 
Project overview

This is an online vegetable shop built with React and TypeScript It displays products and supports search filters favorites, and a shopping cart It also has a separate Strapi server that provides product data

 How the app starts

1. index.html contains the place where the website appears It shows a loading message before React starts
2. main.tsx starts React loads the styles and sets up React Query to manage data requests
3. App.tsx sets up navigation between pages
4. AppRoutes.tsx decides which page to show and connects the cart search and favorites to the shop

 Pages and navigation

-  and /shop: the full shop page
- products: a page that displays products from Strapi
- header, nav and breadcrume: each link displays one part of the interface by itself
-  and add user: both send the visitor back to the shop There is no working login page
- Any other link also redirects to the shop.

 Parts of the shop interface

- `EcobazarHeader.tsx contains search, the favorites button and the cart with its item count and total
- `EcobazarNav.tsx contains the navigation links and the button that opens and closes the menu
- `EcobazarBreadcrumb.tsx shows where the visitor is in the site such as Home then Vegetables
- `EcobazarShop.tsx is the main part of the shop It displays products and lets visitors filter by price rating and tags sort products search and show favorites

On each product card visitors can add the product to their favorites or cart An out-of-stock product is marked unavailable and its add to cart button is disabled The cart calculates the item count and total but there is no real payment or order confirmation

 Data and features

- useState: stores temporary information inside the part of the page that uses it such as whether an add-product window is open form values or whether the shop filters are visible
- Zustand: keeps shared data used by different parts of the site such as cart items search text and favorites The data stays while the site is open but it is not saved after refreshing the page
- Routes: choose which page appears for each link They handle navigation not user data
- useQuery: requests the shops products from the API and tracks whether they are loading have arrived or caused an error The results are cached for five minutes
- useEffect: is used on the products page to start loading products and in the edit form to update the name and price when a different product is selected
- localStorage: saves products added edited or deleted in the same browser so those changes remain after refreshing the page

 Products and the API
useProducts.ts requests products from Strapi through Axios then formats the data so the interface can display the name price image and category If Strapi is not running the shop displays a backup list of vegetables

The /products page users ProductsApitsx to fetch products and show a loading or error message It also lets the visitor retry the request

The add edit and delete buttons are named Addapi Updateapi and Deleteapi However they do not send changes to Strapi right now they save them in the browser instead The cart is also for trying out the interface: it does not reserve stock or complete a real purchase

 Server and design

The Strapi server is in a separate folder inside the project The product model contains the name price and image and there is a separate model for categories One part may need review later: the products category relationship currently points to the article model instead of the category model

The design is in index.css and tailwindStyles.ts and uses Tailwind The footer has links and a sample subscription form, but the subscription form is not connected to a real service

 Change made

In EcobazarShop.tsx I added the missing category definition and connected it to the filter state to fix the TypeScript error The TypeScript check passed after the change

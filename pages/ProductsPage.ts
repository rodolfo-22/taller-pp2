import { Page } from '@playwright/test';
2
3 export class ProductsPage {
4 readonly page: Page;
5 readonly title;
6
7 constructor(page: Page) {
8 this.page = page;
9 this.title = page.locator('.product_label');
10 }
11
12 async verifyIsOnProductsPage() {
13 await this.title.waitFor();
14 }
15 }

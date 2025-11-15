import { Page } from '@playwright/test';
2
3 export class LoginPage {
4 readonly page: Page;
5 readonly usernameInput;
6 readonly passwordInput;
7 readonly loginButton;
8
9 constructor(page: Page) {
10 this.page = page;
11 this.usernameInput = page.locator('#user-name');
12 this.passwordInput = page.locator('#password');
13 this.loginButton = page.locator('#login-button');
14 }
15
16 async goto() {
17 await this.page.goto('https://www.saucedemo.com/v1/index.html');
18 }
19
20 async login(username: string, password: string) {
21 await this.usernameInput.fill(username);
22 await this.passwordInput.fill(password);
23 await this.loginButton.click();
24 }
25 }
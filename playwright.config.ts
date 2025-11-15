1 import { defineConfig } from '@playwright/test';
2
3 export default defineConfig({
4 testDir: './tests',
5 retries: 1,
6 use: {
7 headless: true,
8 screenshot: 'only-on-failure',
9 video: 'retain-on-failure',
10 },
11 });
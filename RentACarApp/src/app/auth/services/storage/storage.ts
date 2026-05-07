import { Injectable } from '@angular/core';

const USER = "user";
const TOKEN = "token";

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor() { }

  static saveToken(token: string): void {
    window.localStorage.setItem(TOKEN, token);
  }

  static saveUser(user: any): void {
    window.localStorage.setItem(USER, JSON.stringify(user));
  }

  static getUser(): any | null {
    const item = window.localStorage.getItem(USER);
    return item ? JSON.parse(item) : null;  // <-- fallback za null
  }

  static getToken(): string | null {
    return window.localStorage.getItem(TOKEN);
  }

  static getUserId(): string {
    const user = this.getUser();
    return user?.id ?? '';  // <-- koristi opcional chaining i fallback
  }

  static getUserRole(): string {
    const user = this.getUser();
    return user?.role ?? '';  // <-- koristi opcional chaining i fallback
  }

  static isAdminLoggedIn(): boolean {
    return !!this.getToken() && this.getUserRole() === "ADMIN";
  }

  static isCustomerLoggedIn(): boolean {
    return !!this.getToken() && this.getUserRole() === "CUSTOMER";
  }

  static logout(): void {
    window.localStorage.removeItem(USER);
    window.localStorage.removeItem(TOKEN);
  }
}

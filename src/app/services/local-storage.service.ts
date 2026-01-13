// src/app/local-storage.service.ts
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class LocalStorageService {

    constructor() { }

    // Set an item in local storage
    setItem(key: string, value: any): void {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error('Error setting localStorage item:', error);
        }
    }

    // Get an item from local storage
    // Returns null if the item doesn't exist or an error occurs
    getItem(key: string): any {
        try {
            const storedItem = localStorage.getItem(key);
            return storedItem ? JSON.parse(storedItem) : null;
        } catch (error) {
            console.error('Error getting localStorage item:', error);
            return null;
        }
    }

    // Remove an item from local storage
    removeItem(key: string): void {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error('Error removing localStorage item:', error);
        }
    }

    // Clear all local storage
    clearAll(): void {
        try {
            localStorage.clear();
        } catch (error) {
            console.error('Error clearing all of localStorage:', error);
        }
    }
}

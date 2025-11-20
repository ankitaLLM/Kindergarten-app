/**
 * Storage Utility
 */

window.StorageUtils = {
    KEY: 'kindergarten_app_progress',

    getAll() {
        const data = localStorage.getItem(this.KEY);
        return data ? JSON.parse(data) : {};
    },

    save(moduleId, data) {
        const current = this.getAll();
        current[moduleId] = { ...current[moduleId], ...data, lastUpdated: new Date().toISOString() };
        localStorage.setItem(this.KEY, JSON.stringify(current));
    },

    get(moduleId) {
        const all = this.getAll();
        return all[moduleId] || {};
    }
};

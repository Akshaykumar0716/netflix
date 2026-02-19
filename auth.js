const auth = {
  STORAGE_KEY: 'netflix_user',

  login(email, password) {
    const user = { email, loggedInAt: Date.now() };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
  },

  logout() {
    localStorage.removeItem(this.STORAGE_KEY);
  },

  isLoggedIn() {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (!data) return false;
    try {
      const user = JSON.parse(data);
      return !!user?.email;
    } catch {
      return false;
    }
  },

  getUser() {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  }
};

export const store = {
  state: {
    user: null,
    preferences: {
      emailReports: false,
      weeklyDigest: true,
      loginAlerts: true,
      dataSharing: false
    }
  },
  listeners: [],
  
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  },
  
  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.listeners.forEach(listener => listener(this.state));
  },
  
  login(user, token) {
    localStorage.setItem('raveneye_token', token);
    localStorage.setItem('raveneye_user', JSON.stringify(user));
    this.setState({ user: { ...user, token } });
  },
  
  logout() {
    localStorage.removeItem('raveneye_token');
    localStorage.removeItem('raveneye_user');
    this.setState({ user: null });
  },
  
  init() {
    const token = localStorage.getItem('raveneye_token');
    const userStr = localStorage.getItem('raveneye_user');
    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        this.setState({ user: { ...user, token } });
      } catch(e) { /* ignore */ }
    }
  }
};
store.init();

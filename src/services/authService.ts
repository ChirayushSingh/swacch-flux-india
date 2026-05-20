import apiClient from '@/lib/api-client';

export const AuthService = {
  login: async (credentials: any) => {
    // 🚧 DEMO MODE: Bypassing the backend since Railway is down
    console.log("Mocking login for demo mode...");
    const mockData = {
      user: {
        id: "mock-admin",
        name: "BMC Admin",
        email: "admin@bmc.gov.in",
        orgId: "BMC"
      },
      tokens: {
        access: {
          token: "mock-jwt-token"
        }
      }
    };
    
    localStorage.setItem('token', mockData.tokens.access.token);
    localStorage.setItem('user', JSON.stringify(mockData.user));
    localStorage.setItem('tenantId', mockData.user.orgId);
    
    return mockData;
  },

  logout: async () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('tenantId');
    window.location.href = '/login';
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  getTenantId: () => {
    return localStorage.getItem('tenantId');
  }
};

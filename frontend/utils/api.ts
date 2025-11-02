const API_BASE_URL = 'http://localhost:3000';

export const weatherApi = {
  async getWeather(city: string): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/weather/${encodeURIComponent(city)}`, {
      credentials: 'include', // Importante para cookies
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Erro: ${response.statusText}`);
    }

    return response.json();
  },

  // Função para ler cookies do browser
  getCookie(name: string): string | null {
    if (typeof document === 'undefined') return null;
    
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
    return null;
  },

  // Obter último resumo do clima do cookie
  getLastWeatherSummary(): { city: string; temp: number; desc: string } | null {
    const summary = this.getCookie('lastWeatherSummary');
    if (summary) {
      try {
        return JSON.parse(summary);
      } catch {
        return null;
      }
    }
    return null;
  },

  // Obter última cidade do cookie
  getLastCity(): string | null {
    return this.getCookie('lastCity');
  }
};
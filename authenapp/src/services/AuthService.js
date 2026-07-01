// src/services/AuthService.js

const API_BASE_URL = 'http://localhost:3100';

const AuthService = {
    login: async (nom_utilisateur, motDePasse) => {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ 
                nom_utilisateur, 
                motDePasse 
            })
        });

        if (!response.ok) {
            throw new Error('اسم المستخدم أو كلمة المرور خاطئة');
        }

        return response.json();
    },

    logout: () => {
        localStorage.removeItem('token');
    }
};

export default AuthService;
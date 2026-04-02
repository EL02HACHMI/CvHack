import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class AuthService {
    login(email: string, password: string) {
        const demoUser = {
            id: '1',
            email: 'test@cvhack.com',
            password: '123456',
            name: 'Test User',
        };

        if (email !== demoUser.email || password !== demoUser.password) {
            throw new UnauthorizedException('Email ou mot de passe incorrect');
        }

        return {
            message: 'Connexion réussie',
            user: {
                id: demoUser.id,
                email: demoUser.email,
                name: demoUser.name,
            },
            token: 'fake-jwt-token-for-now',
        };
    }
}
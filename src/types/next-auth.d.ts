import 'next-auth';
import 'next-auth/jwt';

/**
 * Type definitions for NextAuth extending the default User, Session, and JWT
 * to include custom properties from the backend authentication response.
 *
 * These types align with the backend's LoginResponseDto and UserResponseDto.
 */

declare module 'next-auth' {
  /**
   * Extends the default session user object
   * Matches the backend UserResponseDto
   */
  interface User {
    id: string;
    email: string;
    name: string;
    role: 'CONSULTANT' | 'CRAFTSMAN' | 'ADMIN';
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    createdAt: string;
    accessToken: string;
    refreshToken: string;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: 'CONSULTANT' | 'CRAFTSMAN' | 'ADMIN';
      status: 'PENDING' | 'APPROVED' | 'REJECTED';
      createdAt: string;
    };
    accessToken: string;
  }
}

declare module 'next-auth/jwt' {
  /**
   * Extends the default JWT token
   * Stores user data and tokens between sessions
   */
  interface JWT {
    id: string;
    email: string;
    name: string;
    role: 'CONSULTANT' | 'CRAFTSMAN' | 'ADMIN';
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    createdAt: string;
    accessToken: string;
    refreshToken: string;
  }
}

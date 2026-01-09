import CredentialsProvider from "next-auth/providers/credentials"
import NextAuth, { type Session } from "next-auth"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {
    interface User {
        isSubscribed: boolean
        accessToken: string
    }
}

export const {
    handlers: { GET, POST },
    auth,
    signIn,
    signOut,
} = NextAuth({
    trustHost: true, // Required for NextAuth to work with proxies/reverse proxies (Coolify)
    providers: [
        CredentialsProvider({
            credentials: {
                email: { type: "email" },
                password: { type: "password" },
            },
            async authorize(credentials) {
                try {
                    const authResponse = await fetch("https://admin.superfitai.com/auth/login/", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                        },
                        body: JSON.stringify({
                            email: credentials?.email,
                            password: credentials?.password,
                        }),
                    })
                    if (!authResponse.ok) {
                        return null
                    }

                    const user = await authResponse.json()
                    user.isSubscribed = user.has_subscription
                    user.name = user.name
                    user.email = credentials?.email
                    user.accessToken = user.access
                    return user

                } catch (error) {
                    console.log(error)
                }

                return null
            },
        }),
    ],
    pages: {
        signIn: "/login"
    },
    session: {
        strategy: "jwt",
        //maxAge: 10
    },
    callbacks: {
        async jwt({ token, user, trigger, session }) {
            if (trigger === 'update' && session.done) {
                token.isSubscribed = true
            }

            if (user) {
                token = { ...token, ...user }
            }
            return token
        },
        async session({ session, token }: { session: Session; token?: JWT }) {
            if (token && session.user) {
                session.user = { ...session.user, ...token }
            }
            return session

        },

    }
})
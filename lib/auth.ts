import CredentialsProvider from "next-auth/providers/credentials"
import NextAuth, { type Session } from "next-auth"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {
    interface User {
        isSubscribed: boolean
    }

}



export const {
    handlers: { GET, POST },
    auth,
    signIn,
    signOut,
} = NextAuth({
    providers: [
        CredentialsProvider({
            credentials: {
                email: { type: "email" },
                password: { type: "password" },
            },
            async authorize(credentials) {
                try {
                    const authResponse = await fetch("http://admin.superfitai.com/auth/login/", {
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
                    user.isSubscribed = false
                    user.name = "Superfit user"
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
        async jwt({ token, user }) {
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
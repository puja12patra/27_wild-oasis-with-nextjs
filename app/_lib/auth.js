
//1st set up few env

import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { createGuest, getGuest } from "./data-service";

const authConfig = {
    providers: [
        Google({
            clientId: process.env.AUTH_GOOGLE_ID,
            clientSecret: process.env.AUTH_GOOGLE_SECRET
        }),
        
    ],

  

    callbacks: {
        authorized({auth, request}){
            //if(auth.user) return true , Otherwise false
           return !!auth?.user;
        },

        //new guest created with guestid
        async signIn({user, account, profile})
        {
            try{
              const existingGuest = await getGuest(user.email);

              if(!existingGuest) await createGuest({email: user.email, fullName: user.name});
              return true;

            }catch{
              return false;
            }
        },


        async session({session, user})
        {
            const guest = await getGuest(session.user.email)
            
            session.user.guestId = guest.id;
            return session;
        },
    },

    pages: {
        signIn: "/login"
    }
}
export const {
    auth, 
    signIn, 
    signOut,
    handlers: {GET, POST} 
} = NextAuth(authConfig)
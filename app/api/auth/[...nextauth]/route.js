import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import FacebookProvider from "next-auth/providers/facebook";
import bcrypt from "bcryptjs";
import { User } from "@/app/lib/models/user";
import { connectMongoDB } from "@/app/lib/mongodb";

export const authOptions = {

  providers: [

    // 1️⃣ Custom Credentials Provider
    CredentialsProvider({

      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const { email, password } = credentials;  

          console.log("this is email and password check in CredentialsProvider" ,  email, password);

          if (!email || !password) {
            return null;
          }

          await connectMongoDB();

          const user = await User.findOne({ email });
          if (!user) {
            console.log("User not found:", email);
            return null;
          }

          // Check if user has a password (for OAuth users)
          if (!user.password) {
            console.log("User registered via OAuth, cannot login with credentials:", email);
            return null;
          }

          const isValid = await bcrypt.compare(password, user.password);
          if (!isValid) {
            console.log("Invalid password for user:", email);
            return null;
          }

          console.log("✅ User authenticated successfully:", email);
          return {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            image: user.image
          };
        } catch (error) {
          console.error("❌ Authorization error:", error);
          return null;
        }
      },
    }),

    // 2️⃣ Google Provider
    GoogleProvider({
      clientId: process.env.GOOGLE_CID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),

    // 3️⃣ Facebook Provider
    FacebookProvider({
      clientId: process.env.FACEBOOK_APP_ID,
      clientSecret: process.env.FACEBOOK_APP_SECRET,
    }),

  ],

  session: { strategy: "jwt" },
  
  secret: process.env.NEXTAUTH_SECRET,

  pages: {
    signIn: "/login",
  },

  callbacks: { 
    
    // Login ke baad redirect URLs

    async redirect({ url, baseUrl }) {
   
        console.log("Redirecting URL :", url);
        console.log("Redirect Base URL :", baseUrl);

      // Login ke baad dashboard redirect karna
      if (url === baseUrl || url === `${baseUrl}/user/login` || url === `${baseUrl}/user/register`) {
        return `${baseUrl}/user/dashboard`;
      }
      // Agar already dashboard URL hai to wahi return kar do
      if (url.startsWith(baseUrl)) {
        return url;
      }
      return `${baseUrl}/user/dashboard`;
    },


    // Jab user login karta hai (custom / google / facebook sabke liye chalega)
    async signIn({ user, account, profile }) {
      try {
        console.log("🟢 signIn callback: ", { user, account, profile });

        await connectMongoDB();

        // DB me user save ya update
        const existingUser = await User.findOne({ email: user.email });

        if (!existingUser) {
          console.log("🆕 Creating new user:", user.email);
          await User.create({
            name: user.name || profile?.name || "Unknown User",
            email: user.email,
            image: user.image || profile?.picture,
            provider: account.provider, // "credentials" | "google" | "facebook"
          });
        } else {
          console.log("👤 Existing user found:", user.email);
          // Update user info if needed (optional)
          if (user.image && user.image !== existingUser.image) {
            await User.findOneAndUpdate(
              { email: user.email },
              { image: user.image }
            );
          }
        }

        return true; // allow login
      } catch (error) {
        console.error("❌ signIn callback error:", error);
        return false; // deny login on error
      }
    },


    // JWT token me data add karna 
    async jwt({ token, user }) {
      console.log("jwt token me data add karna" , { token, user });
      if (user) {
        token.id = user.id || user._id || null;
      }
      return token;
    },

    // frontend ke session object me extra data inject karna
    async session({ session, token }) {
      console.log("frontend ke session object me extra data inject karna" , { session, token });
      if (token?.id) {
        session.user.id = token.id;
      }
      return session;
    },
  },  
  
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };

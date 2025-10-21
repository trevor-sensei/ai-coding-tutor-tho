export const metadata = { title: "AI Coding Teacher" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{fontFamily:"ui-sans-serif, system-ui", padding: 16}}>
        <header style={{display:"flex", gap:12, alignItems:"center"}}>
          <h1>AI Coding Teacher</h1>
          <span style={{opacity:0.7}}>Prototype</span>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}

/* Auth placeholders:
   - In production, install @clerk/nextjs and wrap <ClerkProvider> here.
   - Use <SignedIn>/<SignedOut> guards and <UserButton/> in the header.
*/

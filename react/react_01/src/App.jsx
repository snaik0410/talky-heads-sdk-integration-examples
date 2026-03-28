import { AvatarWidget } from "./components/AvatarWidget";

export default function App() {
  return (
    <main className="app-shell">
      <section className="hero">
        <h1>Welcome to our support experience</h1>
        <p>Our avatar assistant is ready to help.</p>
      </section>
      <AvatarWidget />
    </main>
  );
}

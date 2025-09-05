import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>The fake profile in your inbox</h1>
      <p>Phishing often comes from a profile with a stolen face. Staff can check it.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Report suspicious profiles to your security team.</small></p>
    </main>
  );
}

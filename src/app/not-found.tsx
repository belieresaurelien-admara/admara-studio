import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-admara-black flex items-center justify-center px-6">
      <div className="text-center max-w-2xl">
        <h1 className="font-display text-8xl font-light italic mb-4">404</h1>
        <p className="font-display text-4xl font-light italic mb-6 text-admara-champagne">
          Off-frame.
        </p>
        <p className="font-body text-lg text-admara-ivory/80 mb-12">
          The page you're looking for doesn't exist. Let's get you back to the story.
        </p>
        <Link
          href="/"
          className="inline-block bg-admara-champagne text-admara-black px-8 py-4 font-caption text-sm tracking-widest uppercase hover:bg-admara-light-champagne transition-colors"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}

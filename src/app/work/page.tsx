import { type Metadata } from "next";
import Footer from "~/components/Footer";
import WorkArchive from "~/components/WorkArchive";

export const metadata: Metadata = {
  title: "Work",
  description: "Projects the studio has designed, built and looks after.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <main id="main" tabIndex={-1} className="outline-none">
        <WorkArchive />
      </main>
      <Footer />
    </>
  );
}

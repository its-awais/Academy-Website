import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section className="py-16">
      <h1 className="max-w-xl text-4xl font-semibold tracking-tight">Computer training academy</h1>
      <p className="mt-4 max-w-xl text-slate-600">The public website (About, Courses, Course details, Contact) is built in the next phase and will load its content from the academy database.</p>
      <Link to="/login" className="mt-6 inline-block rounded-md bg-indigo-700 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-800">Staff login</Link>
    </section>
  );
}

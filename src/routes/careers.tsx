import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { Upload } from "lucide-react";
import { submitCvApplication } from "@/lib/submissions.functions";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers | Delberg Attorneys" },
      {
        name: "description",
        content:
          "Join Delberg Attorneys in Pretoria. Register and upload your CV through our recruitment portal, or apply as a candidate attorney.",
      },
      { property: "og:title", content: "Careers | Delberg Attorneys" },
      {
        property: "og:description",
        content:
          "We are proud of being one of the leading law firms in Pretoria with a reputation for excellence.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CareersPage,
});

const SALUTATIONS = ["Mr", "Ms", "Mrs", "Dr", "Adv", "Att"];

function toBase64(file: File): Promise<string> {
  return file.arrayBuffer().then((buf) => {
    const bytes = new Uint8Array(buf);
    let binary = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  });
}

function CvForm() {
  const [values, setValues] = useState({
    salutation: "Mr",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    idNumber: "",
    driverLicence: "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      toast.error("Please attach your CV.");
      return;
    }
    setBusy(true);
    try {
      const fileBase64 = await toBase64(file);
      await submitCvApplication({
        data: { ...values, fileName: file.name, fileType: file.type, fileBase64 },
      });
      toast.success("Thank you — your CV has been received.");
      setValues({
        salutation: "Mr",
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        idNumber: "",
        driverLicence: "",
      });
      setFile(null);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Your CV could not be submitted.");
    } finally {
      setBusy(false);
    }
  }

  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-4 border border-line bg-card p-6 sm:grid-cols-2">
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium text-ink">Salutation</span>
        <select
          value={values.salutation}
          onChange={(e) => setValues((v) => ({ ...v, salutation: e.target.value }))}
          className="w-full border border-line bg-paper px-3 py-2.5 text-sm text-ink focus:border-brass focus:outline-none"
        >
          {SALUTATIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium text-ink">First Name</span>
        <input required value={values.firstName} onChange={set("firstName")} className="w-full border border-line bg-paper px-3 py-2.5 text-sm text-ink focus:border-brass focus:outline-none" />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium text-ink">Last Name</span>
        <input required value={values.lastName} onChange={set("lastName")} className="w-full border border-line bg-paper px-3 py-2.5 text-sm text-ink focus:border-brass focus:outline-none" />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium text-ink">Email</span>
        <input required type="email" value={values.email} onChange={set("email")} className="w-full border border-line bg-paper px-3 py-2.5 text-sm text-ink focus:border-brass focus:outline-none" />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium text-ink">Phone</span>
        <input type="tel" value={values.phone} onChange={set("phone")} className="w-full border border-line bg-paper px-3 py-2.5 text-sm text-ink focus:border-brass focus:outline-none" />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium text-ink">ID Number</span>
        <input value={values.idNumber} onChange={set("idNumber")} className="w-full border border-line bg-paper px-3 py-2.5 text-sm text-ink focus:border-brass focus:outline-none" />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium text-ink">Driver's Licence</span>
        <input value={values.driverLicence} onChange={set("driverLicence")} className="w-full border border-line bg-paper px-3 py-2.5 text-sm text-ink focus:border-brass focus:outline-none" />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium text-ink">CV (PDF, DOC or DOCX)</span>
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          required
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="w-full border border-line bg-paper px-3 py-2 text-sm text-ink file:mr-3 file:border-0 file:bg-ink file:px-3 file:py-1.5 file:text-xs file:font-semibold file:uppercase file:tracking-widest file:text-paper"
        />
      </label>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center gap-2 bg-ink px-8 py-3 text-xs font-semibold tracking-widest uppercase text-paper transition-colors hover:bg-charcoal disabled:opacity-60"
        >
          <Upload className="h-4 w-4" />
          {busy ? "Uploading…" : "Upload CV"}
        </button>
      </div>
    </form>
  );
}

function CareersPage() {
  return (
    <>
      <section className="border-b border-line bg-ink py-16 text-paper">
        <div className="mx-auto max-w-4xl px-6">
          <p className="eyebrow">Join us</p>
          <h1 className="mt-3 text-4xl font-bold md:text-5xl">Careers</h1>
          <p className="mt-4 max-w-2xl text-lg text-paper/75">
            We are proud of being one of the leading law firms in Pretoria with a reputation for
            excellence.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-6 py-14">
        <section>
          <h2 className="eyebrow mb-5">Recruitment Portal</h2>
          <p className="mb-4 leading-relaxed text-ink/80">
            Delberg Attorneys is one of the leading law firms in Pretoria with a reputation for
            excellence. We expect everyone who works here to have exceptional skills and to be
            committed to the highest level of service to our clients.
          </p>
          <p className="leading-relaxed text-ink/80">
            There is no one-size-fits-all for our exceptional people. Through our collective
            efforts, we ensure that people from all races, genders and religions are equally at home
            and can reach their full potential. The development of our team is key and though we're
            all driven by different aspirations, we share the same commitment to quality. It's
            within this dynamic work environment that success thrives.
          </p>
          <p className="mt-6 font-medium text-ink">
            To be part of our dynamic team, kindly register and upload your updated CV:
          </p>
          <CvForm />
        </section>

        <section className="mt-16 border-t border-line pt-10">
          <h2 className="eyebrow mb-5">Candidate Attorneys</h2>
          <h3 className="mb-3 text-lg font-bold text-ink">What we are looking for:</h3>
          <p className="mb-4 leading-relaxed text-ink/80">
            At Delberg Attorneys we invest in our candidate attorneys and our aim is for them to be
            well-rounded, dynamic individuals who are willing and eager to grow in our dynamic firm.
          </p>
          <p className="leading-relaxed text-ink/80">
            Candidates should upload their detailed CV, certified copies of full academic records
            and matric certificate as well as a certified colour copy of ID document to be
            considered. Kindly indicate the year you are applying for articles in your subject line.
          </p>
        </section>
      </div>
    </>
  );
}

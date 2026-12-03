import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import type { Cohort } from "@/content/cohorts";
import { siteUrl } from "@/lib/url";

const field =
  "mt-2 block w-full border border-white/25 bg-coal px-4 py-3 text-white placeholder:text-white/40 transition-colors focus:border-scarlet focus:outline-none";

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="font-semibold">{label}</span>
      {hint && <span className="muted ml-2 text-sm">{hint}</span>}
      {children}
    </label>
  );
}

const years = ["First year", "Second year", "Third year", "Fourth year", "Fifth year or more", "Graduate student"];

/**
 * The cohort interest form. Submissions, resume included, are emailed to the
 * club inbox through FormSubmit (formsubmit.co), so the site needs no server
 * code or keys. Without an inbox set in src/content/site.ts the form is shown
 * switched off.
 */
export function InterestForm({ email, cohorts }: { email: string | null; cohorts: Cohort[] }) {
  const off = !email;
  return (
    <form
      action={email ? `https://formsubmit.co/${email}` : undefined}
      method="POST"
      encType="multipart/form-data"
      className="grid gap-6"
    >
      <input type="hidden" name="_subject" value="New cohort interest form" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_next" value={`${siteUrl}/cohorts/thanks`} />
      {/* Bots fill this in; people never see it. */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <fieldset disabled={off} className="grid gap-6 disabled:opacity-60">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="First name">
            <input name="First name" required autoComplete="given-name" className={field} />
          </Field>
          <Field label="Last name">
            <input name="Last name" required autoComplete="family-name" className={field} />
          </Field>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Ohio State email">
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="lastname.#@osu.edu"
              className={field}
            />
          </Field>
          <Field label="Phone" hint="optional">
            <input name="Phone" type="tel" autoComplete="tel" className={field} />
          </Field>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field label="Major">
            <input name="Major" required className={field} />
          </Field>
          <Field label="Year">
            <select name="Year" required defaultValue="" className={field}>
              <option value="" disabled>
                Choose one
              </option>
              {years.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </Field>
        </div>

        <fieldset>
          <legend className="font-semibold">
            Which cohorts interest you? <span className="muted text-sm font-normal">Pick any</span>
          </legend>
          <div className="mt-3 flex flex-wrap gap-3">
            {cohorts.map((c) => (
              <label
                key={c.slug}
                className="flex cursor-pointer items-center gap-3 border border-white/25 px-4 py-3 transition-colors has-checked:border-scarlet has-checked:bg-scarlet/15"
              >
                <input type="checkbox" name="Cohorts" value={c.name} className="size-4 accent-scarlet" />
                {c.name}
              </label>
            ))}
          </div>
        </fieldset>

        <Field label="LinkedIn" hint="optional">
          <input name="LinkedIn" type="url" placeholder="https://www.linkedin.com/in/..." className={field} />
        </Field>

        <Field label="Why are you interested in joining?">
          <textarea name="Why interested" required rows={5} className={field} />
        </Field>

        <Field label="Resume" hint="PDF or Word, optional">
          <input
            name="Resume"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf"
            className={`${field} file:mr-4 file:cursor-pointer file:border-0 file:bg-white file:px-4 file:py-2 file:font-semibold file:text-black`}
          />
        </Field>

        <div className="flex flex-wrap items-center gap-6">
          <button
            type="submit"
            className="block-fill group inline-flex min-h-14 cursor-pointer items-center gap-4 bg-scarlet px-7 py-3 font-semibold text-white transition-colors [--fill:var(--color-white)] hover:text-black focus-visible:text-black disabled:cursor-not-allowed"
          >
            Send my interest
            <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          {off && <p className="muted">The form opens soon. Check back in a few days.</p>}
        </div>
      </fieldset>
    </form>
  );
}

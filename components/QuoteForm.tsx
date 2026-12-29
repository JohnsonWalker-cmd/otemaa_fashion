"use client";

import { useState, type FormEvent } from "react";
import { ChatIcon } from "@/components/icons";
import { StylePhotoPicker, type StylePhoto } from "@/components/StylePhotoPicker";
import { categories } from "@/content/site";
import { quoteMessage, whatsappLink } from "@/lib/whatsapp";

const fieldClass =
  "mt-1 block min-h-12 w-full rounded-lg border-2 border-navy-900/20 bg-white px-3 text-base text-ink focus:border-navy-900";
const labelClass = "block font-semibold text-navy-900";

export function QuoteForm() {
  const [sent, setSent] = useState(false);
  const [photos, setPhotos] = useState<StylePhoto[]>([]);
  const uploading = photos.some((photo) => photo.status === "uploading");
  const photoUrls = photos.flatMap((photo) => (photo.url ? [photo.url] : []));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (uploading) return;
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();

    const link = whatsappLink(
      quoteMessage({
        name: value("name"),
        phone: value("phone"),
        category: value("category"),
        outfit: value("outfit"),
        occasion: value("occasion"),
        neededBy: value("neededBy"),
        rush: data.get("rush") === "on",
        ownFabric: value("ownFabric"),
        notes: value("notes"),
        photoUrls,
      }),
    );

    const opened = window.open(link, "_blank");
    if (opened) opened.opener = null;
    else window.location.href = link;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 rounded-2xl bg-white p-5 shadow-sm sm:p-8">
      <p className="text-ink/80">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Your name *
          </label>
          <input id="name" name="name" required autoComplete="name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className={labelClass}>
            Who is it for? *
          </label>
          <select id="category" name="category" required defaultValue="" className={fieldClass}>
            <option value="" disabled>
              Choose one
            </option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="outfit" className={labelClass}>
            What would you like made? *
          </label>
          <input
            id="outfit"
            name="outfit"
            required
            placeholder="e.g. kaba and slit, shirt, party dress"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="occasion" className={labelClass}>
            Occasion
          </label>
          <input
            id="occasion"
            name="occasion"
            placeholder="e.g. wedding, church, funeral"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="neededBy" className={labelClass}>
            Date you need it *
          </label>
          <input id="neededBy" name="neededBy" type="date" required className={fieldClass} />
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-lg bg-gold-300/30 p-4">
        <input
          id="rush"
          name="rush"
          type="checkbox"
          className="mt-1 size-5 shrink-0 accent-navy-900"
        />
        <label htmlFor="rush" className="text-ink">
          <span className="font-semibold text-navy-900">This is urgent (rush order).</span> Rush
          orders cost extra.
        </label>
      </div>

      <fieldset>
        <legend className={labelClass}>Do you have your own fabric? *</legend>
        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
          {["Yes", "No", "Not sure"].map((option) => (
            <label key={option} className="flex min-h-11 items-center gap-2">
              <input
                type="radio"
                name="ownFabric"
                value={option}
                required
                className="size-5 accent-navy-900"
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="notes" className={labelClass}>
          Anything else?
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Colours, sizes, or details about the style"
          className={`${fieldClass} py-2`}
        />
      </div>

      <StylePhotoPicker photos={photos} setPhotos={setPhotos} />

      <div className="flex items-start gap-3">
        <input
          id="agree"
          name="agree"
          type="checkbox"
          required
          className="mt-1 size-5 shrink-0 accent-navy-900"
        />
        <label htmlFor="agree" className="text-ink">
          I have read the{" "}
          <a
            href="#policies"
            className="font-semibold text-navy-900 underline decoration-gold-500 underline-offset-4"
          >
            payment and collection policies
          </a>
          . *
        </label>
      </div>

      <button
        type="submit"
        disabled={uploading}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy-900 px-6 text-lg font-semibold text-cream transition-colors hover:bg-navy-800 disabled:cursor-wait disabled:opacity-60"
      >
        <ChatIcon className="size-5" />
        {uploading ? "Uploading photos…" : "Send request on WhatsApp"}
      </button>

      <p className="text-sm text-ink/75">
        {photoUrls.length > 0
          ? "WhatsApp will open with your details and photo links filled in. Just press send."
          : "WhatsApp will open with your details filled in. You can attach a style picture in the chat before you press send."}
      </p>

      <p role="status" className="font-semibold text-green-800">
        {sent && "WhatsApp should now be open. Press send to share your request."}
      </p>
    </form>
  );
}

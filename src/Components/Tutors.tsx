import Image from "next/image";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import type { ComponentProps } from "react";
import { AppleEmoji } from "./AppleEmoji";

const tutors: {
  id: "english" | "german" | "french";
  flag: ComponentProps<typeof AppleEmoji>["name"];
  name: string;
  photo?: string;
  contactLink: string;
  hourlyRate: { RUB: number; USD: number };
}[] = [
  {
    id: "english",
    flag: "gb",
    name: "Fabion",
    photo: "fabion.webp",
    contactLink: "https://t.me/Fab_BusEng",
    hourlyRate: { RUB: 2000, USD: 25 },
  },
  // { id: "german", flag: "de", hourlyRate: { RUB: 2500, USD: 30 } },
  // { id: "french", flag: "fr", hourlyRate: { RUB: 3000, USD: 35 } },
];

export default async function Tutors() {
  const t = await getTranslations("tutors");
  const format = await getFormatter();
  const currency = (await getLocale()) === "en" ? "USD" : "RUB";

  return (
    <section aria-labelledby="tutors-title" className="w-full bg-gray-50 px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 id="tutors-title" className="text-center text-2xl font-bold md:text-3xl">
          {t("introTitle")}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">{t("introDescription")}</p>

        <div className="mt-8 grid gap-3 sm:gap-6">
          {tutors.map(({ id, flag, name, photo, contactLink, hourlyRate }) => (
            <article
              key={id}
              className="flex min-w-0 flex-col rounded-xl bg-white p-3 shadow-sm sm:p-6"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                {photo && (
                  <Image
                    src={`/${photo}`}
                    alt={name}
                    width={100}
                    height={100}
                    className="size-30 shrink-0 rounded-lg object-cover"
                  />
                )}
                <div className="flex items-center gap-2 sm:gap-3">
                  <span aria-hidden="true">
                    <AppleEmoji name={flag} size={28} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{name}</h3>
                    <p className="text-sm text-gray-600">{t(`profiles.${id}.language`)}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:ml-auto">
                  <a
                    href={contactLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    {t("contact")}
                  </a>
                  <span className="whitespace-nowrap text-sm font-semibold text-slate-900">
                    {t("hourlyPrice", {
                      price: format.number(hourlyRate[currency], {
                        style: "currency",
                        currency,
                        maximumFractionDigits: 0,
                      }),
                    })}
                  </span>
                </div>
              </div>

              <p className="mt-4 whitespace-pre-line text-sm text-gray-700">
                {t(`profiles.${id}.description`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

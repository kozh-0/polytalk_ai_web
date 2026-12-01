import Image from "next/image";
import { getTranslations } from "next-intl/server";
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
  // const format = await getFormatter();
  // const currency = (await getLocale()) === "en" ? "USD" : "RUB";

  return (
    <section aria-labelledby="tutors-title" className="w-full bg-gray-50 px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <h2 id="tutors-title" className="text-center text-2xl font-bold md:text-3xl">
          {t("introTitle")}
        </h2>
        <p className="mt-2 text-center text-sm text-gray-600">{t("introDescription")}</p>

        <div className="mt-8 grid gap-3 sm:gap-6">
          {tutors.map((el) => (
            <article
              key={el.id}
              className="flex min-w-0 flex-col rounded-xl bg-white p-3 shadow-sm sm:p-6"
            >
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                {el.photo && (
                  <Image
                    src={`/${el.photo}`}
                    alt={el.name}
                    width={100}
                    height={100}
                    className="size-30 shrink-0 rounded-lg object-cover"
                  />
                )}
                <div className="flex items-center gap-2 sm:gap-3">
                  <span aria-hidden="true">
                    <AppleEmoji name={el.flag} size={28} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{el.name}</h3>
                    <p className="text-sm text-gray-600">{t(`profiles.${el.id}.language`)}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:ml-auto">
                  <a
                    href={el.contactLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md flex items-center justify-center gap-2 bg-blue-600 px-3 py-2 text-m font-semibold text-white hover:bg-blue-700"
                  >
                    {t("contact")}{" "}
                    <svg
                      aria-hidden="true"
                      className="size-7 shrink-0"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.66-.35-1.02.22-1.61.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.13-.06-.18-.07-.05-.17-.03-.25-.01-.11.02-1.87 1.19-5.28 3.49-.5.34-.95.51-1.36.5-.45-.01-1.31-.25-1.95-.46-.78-.25-1.4-.38-1.35-.81.03-.22.33-.45.91-.68 3.57-1.55 5.94-2.57 7.12-3.05 3.39-1.36 4.09-1.6 4.55-1.6.1 0 .33.02.48.15.12.1.15.24.17.35.01.1.01.19.01.24-.01.09-.02.18-.02.27z" />
                    </svg>
                  </a>
                  {/* <span className="whitespace-nowrap text-sm font-semibold text-slate-900">
                    {t("hourlyPrice", {
                      price: format.number(hourlyRate[currency], {
                        style: "currency",
                        currency,
                        maximumFractionDigits: 0,
                      }),
                    })}
                  </span> */}
                </div>
              </div>

              <p className="mt-4 whitespace-pre-line text-sm text-gray-700">
                {t(`profiles.${el.id}.description`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

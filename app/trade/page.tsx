"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const partners = [
  {
    logo: "/logo1.png",
    name: "Warm up",
    subtitle: "Underfloor heating",
    description: [
      "World's best-selling electric and water underfloor heating Trusted by installers Worldwide.",
      "20% off list price",
      "Free Smart Thermostat on Orders Over £1,000 ",
      "£50 credit to each The Builder Network project order"
    ],
  },
  {
    logo: "/logo2.png",
    name: "Sumup",
    subtitle: "Take card payments on the go",
    description: [
      "Accept payments from all major cards with Sumup. Our members get:",
      "Card reader from £29, 40% off",
      "Zero fees for first £500",
      "A chance to win 2 tickets for a UEFA Champions League 2024/25 League Stage match",
    ],
  },
  {
    logo: "/logo3.png",
    name: "Powered Now",
    subtitle: "Manage your business on the go",
    description: [
      "Win more customers and save hours with quick quoting and invoicing, fast scheduling, project management and more. UK support with you every step of the haymaker more profit with less effort. Our members get an exclusive offer:",
      "1 Year Free Business tier subscription worth £180",
    ]
  },
  {
    logo: "/logo4.png",
    name: "Best Heating",
    subtitle: "Retreating Account Membership",
    description:
      "Retreating is the UK's leading online supplier of exquisite designer radiators, heated towel rails and modern electric heating solutions. Discover outstanding home heating products to help your clients move their heating \"cooler\"."
  },
  {
    logo: "/logo5.jpg",
    name: "easyToolhire",
    subtitle: "Tool & plant hire with easyToolhire",
    description:
      "Enjoy a 20% off tool & plant hire with the promo code MB20. easyToolhire has more than 25 depots across the UK and provides construction professionals and tradespeople with quality tool and plant hire at a price and at the touch of a button."
  },
  {
    logo: "/logo6.png",
    name: "klipboard.",
    subtitle: "Clipboard",
    description:
      "Job Management Software built for your world. Streamline operations, make smarter decisions and supercharge your team with an all-in-one field service platform."
  },
  {
    logo: "/logo7.png",
    name: "Big bathroom shop",
    subtitle: "Job Management Software",
    description:
      "Big Bathroom Shop is a leading online supplier of luxury bathroom and heating products. For high quality bathroom products that provide value, durability, and style to your customers, look no further than Big Bathroom Shop. As a trade account member, you can enjoy a range of exclusive benefits."
  },
  {
    logo: "/logo8.png",
    name: "Biomaterials",
    subtitle: "The ultimate building materials' marketplace",
    description:
      "Reduce the cost of buying materials with Biomaterials. Over 150 local building materials merchants compete to provide you the best quotes. Our members receive £50 off their first order over £500."
  },
];

export default function TradePerksPage() {
  return (
    <div className="bg-white font-sans">
      {/* Hero Section */}
      <section className="bg-[#E9F5F3] py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 items-center gap-12">
          <div className="text-gray-800">
            <p className="font-semibold">Trade Perks</p>
            <h1 className="text-5xl font-bold mt-2">
              See how our partners can help your business
            </h1>
            <p className="mt-4 text-gray-600">
              Discover exclusive deals, discounts, and services tailored for
              tradespeople like you.
            </p>
            <p className="mt-4 text-gray-600">
              In this dedicated section you will find exclusive partner benefits and
              offers for tradespeople on our platform. Our partners are carefully
              selected, so you can choose the right one for your business.
            </p>
          </div>
          <div>
            <Image
              src="/tree.png"
              alt="Partners helping build a business"
              width={500}
              height={400}
            />
          </div>
        </div>
      </section>

      {/* Partners Grid Section */}
      <section className="bg-[#EFF6FF] py-20 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-8 flex flex-col">
              {/* Centered Logo + Content */}
              <div className="flex-grow flex flex-col items-center text-center">
                <Image
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  width={120}
                  height={40}
                  className="h-10 object-contain"
                />
                <h3 className="text-xl font-bold mt-4 text-gray-900">{partner.name}</h3>
                <p className="text-sm font-semibold text-gray-600">{partner.subtitle}</p>

                <div className="mt-4 text-gray-600 text-sm space-y-2 text-left w-full">
                  {Array.isArray(partner.description) ? (
                    <ul className="list-disc list-inside space-y-1">
                      {partner.description.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{partner.description}</p>
                  )}
                </div>
              </div>

              {/* Button */}
              <div className="mt-8">
                <Link
                  href="#"
                  className="inline-block w-full text-center text-blue-600 font-semibold border border-blue-200 py-2 px-6 hover:bg-blue-50 transition-colors"
                >
                  Learn more
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center text-sm text-gray-500">
          <div className="flex space-x-4">
            <Link href="#" className="hover:underline">Support center</Link>
            <Link href="#" className="hover:underline">Privacy</Link>
            <Link href="#" className="hover:underline">Cookie policy</Link>
            <Link href="#" className="hover:underline">Cookie settings</Link>
            <Link href="#" className="hover:underline">Terms and conditions</Link>
          </div>
          <p>&copy; 2008-2025 The Builder Network Limited</p>
        </div>
      </footer>
    </div>
  );
}

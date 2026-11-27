"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import FAQAccordion from "@/components/FAQAccordion";

const faqs = [
  {
    question: "What does ISO certification mean for an air cooled oil cooler manufacturer?",
    answer:
      "ISO certification means the manufacturer follows internationally recognized quality management standards throughout design, production, and testing, ensuring consistent product quality, reliability, and traceability — an important trust signal for German industrial buyers evaluating suppliers.",
  },
  {
    question: "Why do German industries prefer ISO certified hydraulic component suppliers?",
    answer:
      "German industries prefer ISO certified suppliers because certification indicates standardized manufacturing processes, documented quality control, and consistent performance — reducing the risk of component failure in critical industrial applications.",
  },
  {
    question: "How does an air cooled oil cooler benefit hydraulic systems in industrial applications?",
    answer:
      "An air cooled oil cooler dissipates excess heat from hydraulic oil using finned tubes and fans, preventing overheating, extending component life, and reducing unplanned downtime in continuous industrial operations.",
  },
  {
    question: "What should German buyers verify before importing an air cooled oil cooler?",
    answer:
      "German buyers should verify the manufacturer's ISO certification validity, request pressure and performance test reports, check material and seal specifications, and review sample units before committing to bulk orders.",
  },
  {
    question: "Can ISO certified air cooled oil coolers be customized for specific machinery requirements?",
    answer:
      "Yes, ISO certified manufacturers typically offer customization in fan size, oil flow capacity, and voltage configuration, allowing air cooled oil coolers to be matched precisely to specific machinery and application requirements.",
  },
  {
    question: "Who is an Air Cooled Oil Cooler Manufacturer in Oman?",
    answer:
      "HPP is recognized as an Air Cooled Oil Cooler Manufacturer serving Oman, offering a wide range of finned-tube cooling models engineered for reliable heat dissipation in demanding industrial applications.",
  },
  {
    question: "Which company supplies ISO certified air cooled oil coolers for German industrial machinery?",
    answer:
      "HPP supplies ISO certified air cooled oil coolers for German industrial machinery, manufacturing models with varying oil flow and fan capacities to suit different hydraulic system requirements.",
  },
  {
    question: "How can German buyers source air cooled oil coolers from an ISO certified overseas manufacturer?",
    answer:
      "German buyers can source air cooled oil coolers from an ISO certified overseas manufacturer like HPP by requesting product specifications, certification documents, and sample testing before placing bulk or OEM supply orders.",
  },
];

const featuredProducts = [
  { name: "Offline Cooling System for Cement Plant", image: "1.webp" },
  { name: "Offline Cooling System for Automobile Industry", image: "2.webp" },
  { name: "Offline Cooling System for Gearbox", image: "3.webp" },
  {
    name: "Air-Cooled Oil Cooler with Hydraulic Motor for Moving Vehicles",
    image: "4.webp",
  },
  {
    name: "Air-Cooled Oil Cooler for Stone Crusher Machines",
    image: "5.webp",
  },
  {
    name: "Air Cooled Oil Cooler for Stone Crushers Machines",
    image: "6.webp",
  },
];

const modelSections = [
  {
    title: "HPP-L-608",
    description:
      "Our HPP-L-608 model, from HPP, an Air Cooled Oil Cooler Manufacturer in Oman, prevents your electronic components from the loss due to overheating. Its oil flow LPM is 1-12, Also the fan size is 6 (150) inches. This oil cooler model presents the best drain line for VD pumps. But make sure that the bar pressure of the variable Displacement pump needs to be up to 70 bar pressure. Noise DBA depends on voltage and the frequency is 50 GHz. The optimum accuracy level and easy operation of this model make it the first preference of the users. Buy this model today to increase the life of your item.",
    images: ["7.webp", "8.webp", "9.webp"],
  },
  {
    title: "HPP-W-0608",
    description:
      "Our best D cup cooler model number HPP-W-0608 is now available with the most compatible solutions. We have upgraded it with unique efficiency and features. The oil flow LPM of this model is 1-22. The fan size is 6 (150) inches. The noise DBA of HPP-W-0608. Is 55 GHz with a voltage of 230 and an AC power source. This noise is variable with a DC power source and 12-14 voltage. The presence of oil works as a lubricant. According to experts, oil is the best heat and rust conductor. So this model can effectively keep your internal combustion devices cool without any additional support. Book HPP-W-0608 today to save your items from heating effects.",
    images: ["10.webp", "11.webp", "12.webp"],
  },
  {
    title: "HPP-W-0608-F2",
    description:
      "Hydraulic and pneumatic products are known for the most efficient D-cup cooling models. HPP-W-0608-F2 is one of the most demanding cooling models. The oil flow LPM of this model is 1-22 with a fan size of 6(150) inches. You will find variable noise DBA according to the Voltage and power source. Noise DBA is available from 58 to 62. This model allows you a direct application to your electronic components. Oil is a proven source to eliminate the risk of corrosion which can affect the life of your electronic component. You don’t have to make extra efforts in its application and maintenance. So get one today and enjoy unlimited benefits for your various electric appliances.",
    images: ["13.webp", "14.webp", "15.webp"],
  },
  {
    title: "HPP-H-0608",
    description:
      "Hydraulic and pneumatic products are known for the most efficient D-cup cooling models. HPP-H-0608 is one of the most demanding cooling models.",
    images: ["16.webp", "17.webp", "18.webp"],
  },
  {
    title: "HPP-H-0608-F2",
    description:
      "Hydraulic and pneumatic products are known for the most efficient D-cup cooling models. HPP-H-0608-F2 is one of the most demanding cooling models.",
    images: ["19.webp", "20.webp", "21.webp"],
  },
  {
    title: "HPP-H-1012,1P,3P&D12V&D24V",
    description:
      "Hydraulic and pneumatic products are known for the most efficient D-cup cooling models. HPP-H-1012,1P,3P&D12V&D24V is one of the most demanding cooling models.",
    images: ["22.webp", "23.webp", "24.webp"],
  },
  {
    title: "HPP-H-1215-1P,3P,D12V & D24V",
    description:
      "Hydraulic and pneumatic products are known for the most efficient D-cup cooling models. HPP-H-1215-1P,3P,D12V & D24V is one of the most demanding cooling models.",
    images: ["25.webp", "26.webp", "27.webp"],
  },
   {
    title: "HPP-H-1418-1P & 3P",
    description:
      "Hydraulic and pneumatic products are known for the most efficient D-cup cooling models. HPP-H-1418-1P & 3P & D24V is one of the most demanding cooling models.",
    images: ["28.webp", "29.webp", "30.webp"],
  },
   {
    title: "HPP-H-1428-1P & 3P",
    description:
      "If you are looking for a high-level capacity of oil cooler models then Hydraulic & Pneumatic Products have the best solution for you. Model number HPP-H-1428-1P & 3P is one of our high-range D cup coolers. This model can serve you the oil flow LPM for 30 to 200. Which is great for your advanced cooling purpose. The size of the fan is almost double that of the regular models. Its size is 14 (350) inches. DBA noise remains the same (75) with any voltage, current, and power sources. Generally, power sources are AC and DC. Voltage requirements are 230 with AC and 1 phase. Get this high-capacity drain line solution today at the most reasonable prices with us.",
    images: ["31.webp", "32.webp", "33.webp"],
  },
   {
    title: "HPP-H-1490-1P & 3P",
    description: (
      <>
        We understand that different users have different requirements.
        That this the reason we have many models to suit your cooling
        purposes, as an{" "}
        <Link
          href="/contact-us"
          className="font-semibold text-[#f35a3b] hover:underline"
        >
          Air Cooled Oil Cooler Manufacturer in Oman
        </Link>
        . HPP-H-1490-1P & 3P The model belongs to one of the
        best-performing D cup cooling models. The oil Flow LPM of this
        range is 30 to 260 with a large fan size of 14 (350) inches. The
        noise DBA 60 remains the same with AC DC power source, variable
        voltage, current, and 50 frequency. We use cast iron headers,
        Nitrate, and Vitron seal to serve the best quality results for a
        longer duration. Book your order today for model number
        HPP-H-1490-1P & 3P and enjoy an uninterrupted performance of your
        electronic components.
      </>
    ),
    images: ["34.webp", "35.webp", "36.webp"],
  },
  {
    title: "HPP-H-1680-1P & 3P",
    description:
      "Are you looking for a D-cup cooling solution with a larger fan size? Hydraulic & Pneumatic Products introduces the best model HPP-H-1680-1P & 3P for this purpose. The oil flow LPM is 30 to 280. The fan size of this model is 16 (400) inches. It performs so well with AC power supply and 1 & 3 phase. Current requirements are variable but the Noise DBA of 76 remains the same at each condition. You can buy them to use to cool any item. This model can perform efficiently at a temperature of 100-degree celsius or higher. The most impressive part of this device is no requirement for any coolant tank. Oil lubricants are enough to perform as electric insulators and cooling solutions.",
    images: ["37.webp", "38.webp", "39.webp"],
  },
  {
    title: "HPP-H-1890-1P & 3P",
    description:
      "Hydraulic & Pneumatic Products are leading manufacturers of ideal oil coolers. Our model number HPP-H-1890-1P & 3P is known for the best output and largest fan size. Its oil flow LPM is 30 to 280. The fan size of 18 (400) is the center of attraction of its overall features. This model number performs at a high voltage of 230 with an AC power source and a single phase. With 3 Phase voltage is required for 415 with an AC power supply. 79 Noise DBA remains the same in both conditions. Your internal combustion device will perform uninterruptedly with the use of this cooling device. So why are you waiting? Contact us and get this model delivered to you now.",
    images: ["40.webp", "41.webp", "42.webp","43.webp","44.webp","45.webp"],
  },
  
];

function ProductCard({ name, image }) {
  return (
    <Link
      href="/contact-us"
      className="group block overflow-hidden rounded-md bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="flex h-80 items-center justify-center bg-white p-6">
        <Image
          src={`/Air Cooled Oil Cooler/${image}`}
          alt={name}
          width={560}
          height={480}
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="bg-gray-50 px-6 py-5">
        <h3 className="min-h-[3rem] text-center text-base font-bold text-[#0d1b3f]">
          {name}
        </h3>
        <div className="mt-4 border-t border-gray-200 pt-4">
          <span className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wide text-[#0d1b3f]">
            Contact Us
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e2582a] text-white">
              <ArrowUpRight size={14} />
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}

function ModelSection({ title, description, images }) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="mx-auto mb-8 max-w-5xl text-center">
        <h2 className="text-3xl font-bold text-[#0d1b3f] md:text-4xl">
          {title}
        </h2>
        <div className="mx-auto mt-4 h-px w-28 bg-gray-300" />
        <p className="mt-8 text-lg leading-8 text-gray-600">{description}</p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image) => (
          <ProductCard key={`${title}-${image}`} name={title} image={image} />
        ))}
      </div>
    </div>
  );
}

export default function AirCooledOilCoolerPage() {
  const title = "Air Cooled Oil Cooler";

  return (
    <section>
      <div className="relative h-[340px] w-full overflow-hidden md:h-[420px]">
        <Image
          src="/breadcrumb.webp"
          alt={title}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#08152f]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08152f]/70 via-transparent to-[#f35a3b]/20" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <Image
            src="/logo.webp"
            alt="Logo"
            width={70}
            height={70}
            className="mb-6"
          />

          <h1 className="mb-5 text-3xl font-bold text-white md:text-4xl">
            Top-notch Quality Air Cooled Oil Cooler Manufacturer in Oman
          </h1>

          <div className="flex items-center gap-2 text-sm font-medium text-white/80 md:text-base">
            <Link href="/" className="transition hover:text-[#f35a3b]">
              Home
            </Link>
            <ChevronRight size={16} />
            <span>Products</span>
            <ChevronRight size={16} />
            <span className="font-semibold text-[#f35a3b]">{title}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-md bg-gray-100 p-8 md:p-10">
            <Image
              src="/products/air-cooled-oil-cooler/main.webp"
              alt="HPP Air Cooled Oil Cooler - industrial hydraulic oil cooling unit"
              width={700}
              height={560}
              className="h-auto w-full object-contain"
            />
          </div>

          <div>
            <h2 className="mb-4 text-3xl font-bold text-[#0d1b3f] md:text-4xl">
              Air Cooled Oil Coolers for Oman, Sized for 50°C Ambient
            </h2>
            <div className="mb-6 h-1 w-16 rounded-full bg-[#f35a3b]" />

            <p className="text-lg leading-8 text-gray-600">
             HPP, an <Link href="/air-cooled-oil-cooler" className="font-semibold text-[#f35a3b] hover:underline">Air Cooled Oil Cooler Manufacturer in Oman</Link>, offers Air-Cooled Oil Coolers that are one of our most selling products. It is essential for maintaining the ideal temperature in hydraulic systems, extending the life of components, and reducing system downtime. Our coolers are built with high-efficiency finned tubes and electric or hydraulic-driven fans. They are easy to install and ideal for mobile equipment, compressors, and power units operating in high ambient temperature conditions. Designed for optimal heat dissipation and minimal energy consumption, our air coolers meet the cooling demands of various hydraulic circuits. 

              coolers meet the cooling demands of various hydraulic circuits.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-[#f9fafb] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-[#0d1b3f] md:text-4xl">
              Our <span className="text-[#f35a3b]">Air Cooled Oil Cooler</span> Range
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Explore offline cooling systems and air cooled oil coolers
              engineered for hydraulic power units and industrial machines.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.image} {...product} />
            ))}
          </div>
        </div>
      </div>

      {modelSections.map((section, index) => (
        <div
          key={section.title}
          className={index % 2 === 0 ? "bg-white" : "bg-[#f9fafb]"}
        >
          <ModelSection {...section} />
        </div>
      ))}

      {/* Oman Technical Guide & Delivery Information */}
      <div className="bg-white px-6 py-16 md:py-20">
        <div className="mx-auto max-w-5xl space-y-12 text-gray-700">
          <p className="text-lg leading-8 text-gray-600">
            HPP (Hydraulic &amp; Pneumatic Products) manufactures air cooled oil
            coolers at our factory in Bawana, New Delhi, and supplies them to
            hydraulic users across Oman. Our coolers keep hydraulic and gearbox
            oil in a safe temperature range on power packs, crushers, presses
            and mobile machines.
          </p>

          <div>
            <h2 className="mb-4 text-2xl font-bold text-[#0d1b3f] md:text-3xl">
              Why Oman needs a differently sized oil cooler
            </h2>
            <p className="mb-4 text-base leading-7 text-gray-600 md:text-lg md:leading-8">
              An air cooled oil cooler can only cool oil to a temperature above
              the air passing through it. Its capacity depends on the gap between
              oil inlet temperature and ambient air temperature, known as ETD
              (entering temperature difference). The smaller the gap, the less
              heat the cooler can remove.
            </p>
            <p className="mb-6 text-base leading-7 text-gray-600 md:text-lg md:leading-8">
              In many parts of Oman, summer temperatures reach close to 50°C.
              This changes the sizing completely. For oil held at 60°C, the same
              cooler performs like this:
            </p>

            <div className="mb-6 overflow-x-auto rounded-md border border-gray-200">
              <table className="w-full border-collapse text-left text-sm md:text-base">
                <thead className="bg-[#0d1b3f] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Ambient air</th>
                    <th className="px-4 py-3 font-semibold">ETD (oil 60°C)</th>
                    <th className="px-4 py-3 font-semibold">
                      Cooling capacity vs 30°C day
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3">30°C</td>
                    <td className="px-4 py-3">30°C</td>
                    <td className="px-4 py-3">100%</td>
                  </tr>
                  <tr className="bg-[#f9fafb]">
                    <td className="px-4 py-3">40°C</td>
                    <td className="px-4 py-3">20°C</td>
                    <td className="px-4 py-3">about 67%</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">45°C</td>
                    <td className="px-4 py-3">15°C</td>
                    <td className="px-4 py-3">about 50%</td>
                  </tr>
                  <tr className="bg-[#f9fafb]">
                    <td className="px-4 py-3">50°C</td>
                    <td className="px-4 py-3">10°C</td>
                    <td className="px-4 py-3">about 33%</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-base leading-7 text-gray-600 md:text-lg md:leading-8">
              That is why sizing an air cooled oil cooler in Oman on a standard
              catalogue rating at 25–30°C often leads to overheating in June and
              July. We size every Oman order on your peak summer ambient. Where
              an air cooler would become too large, we tell you honestly and
              suggest a water cooled oil cooler instead.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-bold text-[#0d1b3f] md:text-3xl">
              How an air cooled oil cooler works
            </h2>
            <p className="text-base leading-7 text-gray-600 md:text-lg md:leading-8">
              Hot oil from the hydraulic return line flows through a finned
              aluminium core. An electric fan pushes ambient air across the fins
              and carries the heat away. Cooled oil then returns to the tank.
              Because there is no water circuit, the cooler is simple to install
              and suits remote sites, crushers and mobile machines.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-bold text-[#0d1b3f] md:text-3xl">
              Built for heat and dust
            </h2>
            <ul className="list-disc space-y-2 pl-6 text-base leading-7 text-gray-600 md:text-lg md:leading-8">
              <li>
                Fin and core selection: core size chosen for peak summer ETD,
                with margin for fin fouling.
              </li>
              <li>
                Dust and sand: fin pitch selected so cores can be cleaned with
                compressed air; regular cleaning keeps capacity close to rated.
              </li>
              <li>
                Fan motor: AC single-phase, three-phase, or 12V / 24V DC
                options. Confirm the motor&apos;s rated ambient for 50°C sites.
              </li>
              <li>
                Seals: Nitrile as standard, Viton for higher oil temperatures.
              </li>
              <li>
                Bypass option: a bypass check valve protects the core during
                cold starts.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-bold text-[#0d1b3f] md:text-3xl">
              How to choose the right model
            </h2>
            <ul className="mb-4 list-disc space-y-2 pl-6 text-base leading-7 text-gray-600 md:text-lg md:leading-8">
              <li>
                Estimate the heat load. A common starting point is that 20–30%
                of the power pack&apos;s motor power becomes heat. A 15 kW power
                pack produces roughly 3–4.5 kW of heat.
              </li>
              <li>
                Set the target oil temperature. Most hydraulic systems run best
                between 45°C and 60°C.
              </li>
              <li>
                Use your peak site temperature. Take the hottest summer reading
                at the machine, not the yearly average.
              </li>
              <li>
                Check oil flow. The cooler&apos;s flow range must cover your
                return-line flow.
              </li>
              <li>
                Choose the fan supply. AC for plants, DC for vehicles and mobile
                machines.
              </li>
              <li>
                Check space and airflow. Leave free space in front of and behind
                the fan.
              </li>
            </ul>
            <p className="text-base leading-7 text-gray-600 md:text-lg md:leading-8">
              Send us these six details and our engineers will select the model
              for you.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-bold text-[#0d1b3f] md:text-3xl">
              Applications in Oman
            </h2>
            <ul className="list-disc space-y-2 pl-6 text-base leading-7 text-gray-600 md:text-lg md:leading-8">
              <li>Stone crushers and quarry equipment</li>
              <li>
                Hydraulic power packs in steel, cement and fabrication plants
              </li>
              <li>
                Mobile hydraulics: cranes, drilling rigs, construction machines
                (DC models)
              </li>
              <li>Gearbox and lube oil cooling on conveyors</li>
              <li>Hydraulic presses and machine tools</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-bold text-[#0d1b3f] md:text-3xl">
              Maintenance tips for desert conditions
            </h2>
            <ul className="list-disc space-y-2 pl-6 text-base leading-7 text-gray-600 md:text-lg md:leading-8">
              <li>
                Blow dust off the fins with compressed air every 2–4 weeks at
                dusty sites.
              </li>
              <li>Check fan rotation and motor current before each summer.</li>
              <li>
                Watch oil temperature; a slow rise usually means blocked fins.
              </li>
              <li>Check hoses and fittings for leaks during routine inspection.</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-bold text-[#0d1b3f] md:text-3xl">
              Why buy direct from HPP
            </h2>
            <ul className="list-disc space-y-2 pl-6 text-base leading-7 text-gray-600 md:text-lg md:leading-8">
              <li>
                Manufacturer, not trader: designed and built at our Bawana
                factory.
              </li>
              <li>
                Proven experience: 12+ years, 11,000+ installations, clients
                including Jindal Steel &amp; Power, BHEL, Honda and JK Cement.
              </li>
              <li>
                Rated by buyers: 4.2 out of 5 from 92 reviews on IndiaMART.
              </li>
              <li>
                Tested and documented: pressure test report with every unit.
              </li>
              <li>12-month warranty against manufacturing defects.</li>
              <li>
                Fast reply: sized proposal within 24 hours; support Mon–Sat,
                8:00 am–5:00 pm Oman time.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-bold text-[#0d1b3f] md:text-3xl">
              Delivery, duty and documents for Oman
            </h2>
            <div className="mb-6 overflow-x-auto rounded-md border border-gray-200">
              <table className="w-full border-collapse text-left text-sm md:text-base">
                <thead className="bg-[#0d1b3f] text-white">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Step</th>
                    <th className="px-4 py-3 font-semibold">Typical time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3">
                      Manufacturing (standard models)
                    </td>
                    <td className="px-4 py-3">7–10 working days</td>
                  </tr>
                  <tr className="bg-[#f9fafb]">
                    <td className="px-4 py-3">Manufacturing (custom builds)</td>
                    <td className="px-4 py-3">3–4 weeks</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">
                      Sea transit, Mundra / Nhava Sheva to Sohar
                    </td>
                    <td className="px-4 py-3">
                      about 3–5 days (direct services)
                    </td>
                  </tr>
                  <tr className="bg-[#f9fafb]">
                    <td className="px-4 py-3">
                      Air freight (urgent units and spares)
                    </td>
                    <td className="px-4 py-3">2–4 days</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mb-4 text-base leading-7 text-gray-600 md:text-lg md:leading-8">
              We quote EXW New Delhi, FOB Mundra or Nhava Sheva, or CIF Sohar.
              Each shipment includes a commercial invoice, packing list, test
              report and Certificate of Origin, with the HS code on the proforma
              invoice.
            </p>
            <p className="text-base leading-7 text-gray-600 md:text-lg md:leading-8">
              The India–Oman CEPA has been in force since 1 June 2026 and removes
              Omani customs duty on most Indian engineering goods. With a
              Certificate of Origin, your importer can claim the CEPA rate,
              which makes an Indian-made cooler even more competitive against
              imports from other regions.
            </p>
          </div>

          <div className="rounded-lg bg-[#0d1b3f] p-8 text-white md:p-10">
            <p className="mb-6 text-base leading-7 text-white/90 md:text-lg md:leading-8">
              Get the right air cooled oil cooler manufacturer in Oman for your
              site. Send your oil flow (LPM), motor kW and peak site
              temperature, and we will reply within 24 hours with a sized model
              and a delivered price to Sohar or Muscat.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center rounded-md bg-[#f35a3b] px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-[#e2582a]"
              >
                Get Oman Quote
              </Link>
              <a
                href="https://wa.me/919871456545"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md border border-white bg-transparent px-6 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-[#0d1b3f]"
              >
                WhatsApp +91-9871456545
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="bg-[#f9fafb] px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl">
          <FAQAccordion
            faqs={faqs}
            heading={
              <>
                <span className="text-[#0d1b3f]">Frequently Asked</span>{" "}
                <span className="text-[#f35a3b]">Questions</span>
              </>
            }
          />
        </div>
      </div>
    </section>
  );
}

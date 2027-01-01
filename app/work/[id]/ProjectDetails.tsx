import Image from "next/image";
import { StudyIndex } from "./StudyIndex";
import { clientStories, clientStudies } from "./clientStudies";

// Page-specific editorial copy. Keep this server-side and out of the archive and home page.
type ProjectNotes = readonly { heading: string; body: string | readonly string[] }[];

type CaseStudy = {
  subtitle: string;
  overview: string;
  sections: ProjectNotes;
};

export const caseStudies: Partial<Record<string, CaseStudy>> = {
  ...clientStudies,
  "aka-moving": {
    subtitle: "A bilingual website for a Montreal moving company, built around the details an estimator needs before quoting a move.",
    overview: "How much work is involved in a move across town? For AKA Moving, the answer depends as much on the buildings as the distance between them. We redesigned the homepage around a free estimate request, with separate service pages for households and businesses and a phone option for customers who need advice.",
    sections: [
      {
        heading: "What a street address leaves out",
        body: [
          "A third-floor walk-up and a ground-floor apartment can share a street address. For a crew carrying a sofa, they’re very different jobs. An inquiry that says “two bedrooms, moving Saturday” leaves the estimator to find out where the heavy lifting starts.",
          "That distinction shaped the brief for the website. The estimate request needed to capture the conditions at each building in terms a customer could answer without knowing how movers calculate labor or assign a crew.",
        ],
      },
      {
        heading: "Two reasons to visit the site",
        body: [
          "Someone who has already chosen a moving date may be ready to ask for pricing. An office manager comparing companies may first want to know whether AKA handles business relocations. Both arrive on the same homepage.",
          "We placed the estimate form directly below the opening message. Visitors who need more context can continue to the service descriptions and see what a move includes. The phone number stays prominent in the header for anyone who prefers to talk through the job.",
        ],
      },
      {
        heading: "Choosing the right service",
        body: [
          "A household move usually starts with the size of the home and what needs to travel. An office move raises questions about equipment, access hours, and when the business can resume work. A single description of “moving services” gives either customer little to go on.",
          "We separated residential and commercial services so each customer can start with the part of the business that applies to them. The service choice also gives the estimator context for the size and property details that follow.",
        ],
      },
      {
        heading: "A bilingual route to an estimate",
        body: [
          "In Montreal, a customer might research movers in French and share the details with an English-speaking colleague. On a phone, a language option buried deep in the site would make even the first step difficult.",
          "The mobile menu puts language selection close to the service options. Customers can choose English or French while deciding which service fits, then move on to an estimate request without having to translate the company’s service terminology themselves.",
        ],
      },
      {
        heading: "The questions worth asking first",
        body: [
          "The first row of the form asks for the service, size of the space, preferred date, and property type. That order lets customers describe the move before giving their personal information.",
          "A preferred date tells the team when to check availability. Property type and size give the estimator a starting point for assessing the job. A customer can provide all three while still deciding which items to take to the new address.",
        ],
      },
      {
        heading: "Why pickup and delivery are separate",
        body: [
          "One question about elevator access creates an ambiguity. If the customer answers yes, does that apply at pickup, delivery, or both? We gave each location its own address, floor, and elevator fields.",
          "Consider a renter leaving a walk-up for a building with a freight elevator. The two entries show the estimator where the crew will use stairs and where to ask about an elevator reservation. Reversing the move changes the plan, and the form captures that difference.",
        ],
      },
      {
        heading: "Where the phone call adds value",
        body: [
          "Some jobs deserve a conversation. A piano, a tight stairwell, or a loading dock with restricted hours can change the plan. Asking every customer to work through every possible exception would make a straightforward request harder to complete.",
          "The site offers a free estimate by phone alongside the online route. A customer with a specific concern can raise it directly. For online requests, the final row collects a name, phone number, and email so the team can follow up.",
        ],
      },
      {
        heading: "What the estimator can act on",
        body: [
          "Take the renter with the freight elevator. The request identifies the service, date, size, and access at both buildings. The estimator can open the conversation by asking, “What time can you reserve the elevator at your new place?”",
          "That answer helps the team work backward from the delivery window when discussing loading time. The website handles the details customers can supply on their own and leaves the scheduling judgment and final price with AKA Moving.",
        ],
      },
    ],
  },
  "the-ultrasound-source": {
    subtitle: "A portable ultrasound catalog that lets clinics shop by brand or application and request a quote at either stage of their search.",
    overview: "The Ultrasound Source sells new, used, and refurbished equipment. Its buyers range from purchasing managers looking for an exact replacement to practices comparing systems for the first time. We organized the catalog around what each buyer knows when they arrive and where they’re ready to ask about pricing.",
    sections: [
      {
        heading: "One catalog, two buying decisions",
        body: [
          "A purchasing manager might arrive with “Samsung HM70 EVO” written on a requisition. The immediate task is to find that machine, verify the model, and ask what it costs. A practice opening a new location may know the intended use but have no manufacturer in mind.",
          "Requiring a brand choice would make the second buyer guess. Sending both buyers through a broad introduction to ultrasound equipment would slow down the first. The catalog needed to support both starting points.",
        ],
      },
      {
        heading: "How buyers enter the catalog",
        body: [
          "We put “Shop by Brand” and “Shop by Application” alongside each other in the navigation. A buyer replacing familiar equipment can follow the manufacturer’s name. Someone exploring an intended use can start with the application and see which machines to investigate.",
          "The store remains available for a third task. Buyers who want to see current offers can go directly to inventory, where the cards put product names, pricing, and included items together.",
        ],
      },
      {
        heading: "When similar names matter",
        body: [
          "Two machines in the store preview share the words “GE Logiq e.” One is the NextGen and the other is the BT12. That difference is easy to miss when someone is scanning a list or passing a recommendation to a colleague.",
          "We kept each model’s full name with its photo and price. A buyer preparing an internal shortlist can refer to the precise model when requesting more information, even when both machines come from the same product family.",
        ],
      },
      {
        heading: "What the quoted price covers",
        body: [
          "A purchasing team needs to understand what it gets for the listed amount. If one offer includes a transducer and another requires a separate purchase, comparing the headline prices alone could lead to an incomplete budget.",
          "The two GE cards in the project screenshot each list a 90-day warranty and one standard transducer. Matching details appear in the same place on each card, so a buyer can establish what the offers share before looking into the differences.",
        ],
      },
      {
        heading: "Reading the financing options",
        body: [
          "The store preview gives a useful example of how two prices can describe one offer. For the BT12, the card shows a monthly payment starting at $239 and a purchase price of $10,500. These figures belong to the captured listing and can change with inventory.",
          "The monthly amount carries a “payments as low as” label. The purchase price sits below the model name. A coordinator gathering purchase costs can pick out the full amount while a colleague exploring financing can identify which payment to ask about.",
        ],
      },
      {
        heading: "A quote before the shortlist",
        body: [
          "For the new practice, the most useful next step might be a conversation with the supplier. The team can describe what it needs even if it cannot name the model it intends to buy.",
          "We placed a Product Quote form beside the inventory. It asks what the visitor is looking for and collects a name, email address, and phone number. Buyers can keep the equipment list in view while deciding how to describe their request.",
        ],
      },
      {
        heading: "A closer look at the HM70 EVO",
        body: [
          "The buyer with the requisition has a more specific task. On the Samsung HM70 EVO page, the full model name and description sit beside a gallery with several views of the machine. The buyer can check the product against the request before contacting sales.",
          "We placed “Get a Quote” directly beneath the description. A purchasing manager who has already identified the machine has a clear place to ask for pricing without returning to the main store.",
        ],
      },
      {
        heading: "What the supplier hears first",
        body: [
          "The two routes lead to different opening questions. A new practice might ask which portable systems suit its needs. The purchasing manager can ask whether a specific HM70 EVO is available and what the offer includes.",
          "The site also gives visitors who are still researching a separate resource center. They can read about the equipment before approaching sales. Together, the catalog, product pages, and articles let buyers decide when they have enough information to start a useful conversation.",
        ],
      },
    ],
  },
  "deliver-my-motor": {
    subtitle: "A UK vehicle transport marketplace where owners compare delivery quotes and carriers look for jobs that fit their routes.",
    overview: "An auction buyer needs to get a car home. A transporter finishing a job nearby might be able to collect it. Deliver My Motor brings those two people together. We designed separate routes through the website so each can understand the job, the offer, and what happens when the owner books a carrier.",
    sections: [
      {
        heading: "The first question after an auction",
        body: [
          "A buyer wins a car at an auction several hours from home. The auction house has set a collection deadline. The buyer knows where the car is and where it needs to go, but may never have booked vehicle transport before.",
          "Before entering any details, the buyer has a practical concern. Does requesting a price mean agreeing to a delivery? The answer determines whether someone still comparing options feels ready to post the job.",
        ],
      },
      {
        heading: "A different calculation for carriers",
        body: [
          "A transporter finishing a delivery near the auction site sees a possible return job. A pickup five miles away looks promising, but the destination could take the driver hundreds of miles away from the next collection.",
          "For that driver, the useful information is the relationship between pickup, destination, distance, and fee. The customer’s instructions for booking a delivery offer little help with that calculation. We gave carriers their own page and a separate explanation of how to quote.",
        ],
      },
      {
        heading: "A quote comes before a booking",
        body: [
          "The customer homepage offers “Request Quotes” and “How It Works” side by side. A returning customer can go straight to the request. A first-time visitor can check the process before sharing trip details.",
          "The page breaks the transaction into three steps. The owner lists the delivery, receives transport quotes, and then books the move. Separating those steps shows the auction buyer exactly where the decision to hire a carrier happens.",
        ],
      },
      {
        heading: "Naming the job in the owner’s words",
        body: [
          "Customers often know their situation better than the terminology a transport company uses. Someone who has just purchased a vehicle can recognize “Car Auction Pickup.” An owner stranded with a broken-down car has a different reason to look for help.",
          "The delivery services page puts those situations alongside motorcycle delivery, van collection, and other options. It also explains the choice between a driver moving the vehicle and a transporter carrying it. That gives the owner a concrete question to ask when comparing offers.",
        ],
      },
      {
        heading: "How to weigh similar offers",
        body: [
          "Two quotes can be close in price and still leave the owner with a difficult choice. When an auction house has a firm collection window, communication about pickup can matter as much as the quoted amount.",
          "The customer reviews shown on the delivery page describe experiences such as staying in touch during transit and sending photos. Those examples give a prospective customer specific points to discuss with a carrier, including when to expect updates and how delivery will be confirmed.",
        ],
      },
      {
        heading: "What a job looks like to a driver",
        body: [
          "On the transporter page, a list of recently accepted jobs gives carriers a preview of marketplace activity. Each entry brings the vehicle or job description together with the collection area, delivery area, mileage, and fee.",
          "The heading matters. These are examples of jobs other carriers have accepted. A driver exploring the service can see what a typical listing contains without mistaking those examples for open work. The instructions below explain how to browse available jobs and quote on suitable routes.",
        ],
      },
      {
        heading: "The moment both sides agree",
        body: [
          "For the auction buyer, accepting an offer means choosing who will collect the vehicle. For the carrier, acceptance is the point at which a potential job becomes a collection to arrange. Both need to understand what to do next.",
          "The carrier guidance covers communication and pickup arrangements after acceptance. In the auction example, that’s when the two parties can confirm the collection window, agree on who will release the keys, and clarify where the car should be delivered.",
        ],
      },
      {
        heading: "A return trip worth quoting on",
        body: [
          "Suppose the driver’s next stop is near the buyer’s home. The collection point, destination, and mileage now tell a useful story. The driver could carry the auction car on a trip the truck was already scheduled to make, provided the collection window works.",
          "The driver has a reason to quote. The buyer has a reason to ask whether the driver can meet the deadline. That’s the business purpose of showing route details to carriers and explaining the booking decision to owners. Each side can judge the same trip on its own terms.",
        ],
      },
    ],
  },
};

const notes: Record<string, ProjectNotes> = {
  "cleaning-depot": [
    {
      heading: "Defining the cleaning job",
      body: "A facilities manager arranging industrial cleaning needs a clear picture of the work before asking for a booking. A routine visit and a larger one-time cleanup call for different conversations. The template gives each service room for a description, letting a contractor explain the work a customer can request.",
    },
    {
      heading: "Taking a booking request",
      body: "A manager can review the options and identify a service before starting a request. For a cleaning company adapting the template, that sequence also suggests what to put on each page. The service description can cover the spaces and tasks involved, while the booking step can focus on arranging a visit.",
    },
  ],
  "carpet-clean-uk": [
    {
      heading: "What needs cleaning?",
      body: "A homeowner looking to refresh a sofa has a different job in mind from someone preparing a carpeted rental for new tenants. The template gives carpet and upholstery cleaning separate descriptions. A customer can recognize the work by the item in their home, even if they are unfamiliar with professional cleaning methods.",
    },
    {
      heading: "Checking the service area",
      body: "For a local provider, the postcode can decide whether a quote is useful. The service area information gives visitors a chance to check coverage before contacting the business. A company using the template can pair its list of towns with the relevant cleaning services and a clear way to request pricing.",
    },
  ],
  "ironjet": [
    {
      heading: "A first look inside the club",
      body: "Someone considering a gym may want to see where they will train before looking at a membership. Photography introduces the space. The training section then turns that first impression into a practical question about which activities could fit into the visitor’s week.",
    },
    {
      heading: "Matching a program to a membership",
      body: "A visitor comparing programs may already have a particular type of training in mind. The membership section gives them a place to continue once they have found an activity that interests them. A club adapting the template can explain which programs each membership includes and how to get started.",
    },
  ],
  "virtua-assistant": [
    {
      heading: "What could an assistant take on?",
      body: "A business owner may feel overwhelmed by recurring work without knowing what a remote assistant could handle. The template introduces the kinds of help available. A reader can compare those examples with a typical workday and start identifying responsibilities that could move off their own calendar.",
    },
    {
      heading: "Starting a hiring conversation",
      body: "A useful inquiry might describe the tasks that repeat every week, the hours when support matters most, and who will work with the assistant. Placing the invitation to get in touch after the service descriptions gives the reader a chance to form that brief as they browse.",
    },
  ],
  "jobnin": [
    {
      heading: "Searching with a role in mind",
      body: "Someone who already knows the job title they want can start with search. A less certain applicant may prefer to browse several openings and see how employers describe similar roles. The template supports both behaviors by placing a searchable collection of jobs at the center of the experience.",
    },
    {
      heading: "Reading several openings in a row",
      body: "Applicants often scan a list twice, first to find promising positions and then to choose which ones deserve a closer look. Each listing uses the same visual order, so someone comparing neighboring entries can keep their eyes on the same part of each card as they move down the page.",
    },
  ],
  "trader-sme": [
    {
      heading: "Putting a time period in context",
      body: "The same summary figure can tell a different story over a day or a month. In this dashboard concept, the date control establishes the period under review. The reader can take in the overall figures and then look at the asset charts with that time frame in mind.",
    },
    {
      heading: "Tracing a change to a record",
      body: "A chart draws attention to a change, while a trade record gives the reader an individual entry to inspect. The design puts those levels of detail together. Someone reviewing the example can move from a broad pattern to a particular entry and consider what they would want to investigate next.",
    },
  ],
  "aegis": [
    {
      heading: "Two audiences for one platform",
      body: "A finance team reviewing treasury activity and a developer evaluating a payments API need different kinds of detail. The Aegis concept offers both a dashboard and a developer view. The first shows how activity could be reviewed, while the second introduces the requests a developer would work with.",
    },
    {
      heading: "Following a payment through the screens",
      body: "The routing and fraud control screens give a reader two specific places to look when exploring how a payment might be handled. The documentation view then shows how the same product could explain its integration to an engineer. Together the examples illustrate the interface choices behind a payment workflow.",
    },
  ],
  "odyssey": [
    {
      heading: "Knowing which workspace is active",
      body: "People who work across several organizations may see very similar dashboards throughout the day. The workspace selector gives the current organization a visible place in the interface. A reader exploring the concept can begin with the team they are interested in before interpreting that workspace’s reports.",
    },
    {
      heading: "Separating reports from administration",
      body: "Checking a report is a routine task for a team member. Changing someone’s role is a separate decision that belongs in an administrative view. The Odyssey screens distinguish those tasks by giving reports, permissions, and settings their own locations within the workspace.",
    },
  ],
  "purrfect-hub": [
    {
      heading: "From a photo to a profile",
      body: "A photo may be what makes someone pause on an adoption site. The next question is whether that pet could fit into their home. The discovery view presents several animals together, while the individual profiles give a prospective adopter a place to slow down and learn about a particular pet.",
    },
    {
      heading: "Different ways to get involved",
      body: "Some visitors are ready to learn about adoption steps as soon as they find an animal they like. Others may want to support the organization while they consider whether adoption is right for them. The concept gives each group a way to continue from the pet profiles.",
    },
  ],
  "pawsome": [
    {
      heading: "Finding supplies for a particular pet",
      body: "A shopper replacing a favorite product will probably look for its category first. Someone bringing home a new pet may have a breed in mind and few ideas about supplies. Pawsome pairs familiar store categories with a breed selector to show how a shop could serve both kinds of visitors.",
    },
    {
      heading: "Browsing beyond the shopping list",
      body: "Featured products give people a small selection to browse when they are open to ideas. The community section serves a different purpose, offering a place to explore the pet care side of the brand. Shoppers can move between those areas and the main product categories as their interests change.",
    },
  ],
  "exhaust-clean": [
    {
      heading: "Starting with a familiar detail",
      body: "A driver may know their vehicle well and still be unfamiliar with the names of diesel exhaust services. The vehicle selector in this Australian service concept starts with something the customer can identify. The service descriptions then give the driver context for a conversation with the business.",
    },
    {
      heading: "Preparing a service question",
      body: "The company and contact screens give visitors a way to check who provides the work and ask about their own vehicle. A driver can use the vehicle category and the service they just read about as a starting point for the inquiry, leaving the specific assessment to the service provider.",
    },
  ],
  "velocity": [
    {
      heading: "Looking up an individual payout",
      body: "A wallet balance provides a quick overview, but someone tracing a payout needs to see the entry behind it. The Velocity concept pairs wallet views with a transaction ledger. A reader can follow the example from the account overview to an individual record and see where each piece of information belongs.",
    },
    {
      heading: "The developer’s side of the same task",
      body: "The payout API example presents the operation from an engineer’s perspective. The webhook section introduces a related question about how an application would learn about an update. A developer reviewing the concept can compare those technical examples with the activity a user would see in the ledger.",
    },
  ],
  "incode": [
    {
      heading: "What a developer needs to see first",
      body: "A developer landing on a cloud platform’s homepage may be looking for one particular tool. InCode introduces the available tools before directing the reader toward documentation. That order gives someone evaluating the platform a concrete topic to look up once they reach the technical material.",
    },
    {
      heading: "Reading the same story on a phone",
      body: "A phone gives the tool descriptions and calls to action much less horizontal space. The mobile concept keeps the product introduction and the route to documentation in the same reading order. Comparing the two layouts shows which pieces of the product story remain prominent on a smaller screen.",
    },
  ],
  "dev-api": [
    {
      heading: "Learning from an example request",
      body: "An API can be hard to evaluate from a list of features alone. This concept introduces a sample request and a playground where a developer could explore the operation. The example gives the surrounding feature descriptions a practical reference point as the reader works through the product page.",
    },
    {
      heading: "Questions before adopting a tool",
      body: "Once a developer understands the example, the questions often shift toward cost and ongoing changes. The pricing information and release notes give those topics their own place. Someone comparing tools could review the available plans and recent updates without losing the technical context of the playground.",
    },
  ],
  "nexus-esports": [
    {
      heading: "Watching now or catching up",
      body: "A fan arriving during a match wants a direct route to the broadcast. Someone visiting afterward may already know the score and want to replay a standout moment. The Nexus concept separates the broadcast area from the video library, giving each visit a different starting point.",
    },
    {
      heading: "Putting names to the action",
      body: "A highlight can introduce a viewer to a player they have never followed before. The roster gives that viewer a place to connect a name with a team role. The community section offers another destination for fans who want to keep up with the team between events.",
    },
  ],
  "novacore-esports": [
    {
      heading: "Finding the next match",
      body: "A supporter planning when to watch and a newcomer learning about the team have different priorities. NovaCore places fixtures in a dedicated match center. That gives a returning fan a familiar place to check the schedule, while someone just getting to know the team can start with the roster.",
    },
    {
      heading: "Connecting a fixture to a tournament",
      body: "An individual match is easier to place when a fan knows which competition it belongs to. The tournament view supplies that wider context. Player profiles answer a separate question about the lineup, so a reader can explore the event and the people competing in it at their own pace.",
    },
  ],
  "themesjet": [
    {
      heading: "Choosing a starting point for a website",
      body: "A business with a WordPress site already has an important constraint when it starts shopping for a design. Themes Jet organizes templates by platform so that buyer can narrow the options early. Someone still deciding what to build can browse the broader collection of digital products first.",
    },
    {
      heading: "When a template needs more work",
      body: "A buyer may like the structure of a template and still need changes to the design. The marketplace gives custom services a separate place alongside the ready-made products. That gives the buyer a way to explore adaptation with a particular template in mind and a concrete example to discuss with the team.",
    },
  ],
};

const stories = {
  ...clientStories,
  "aka-moving": {
    title: ["Inside the", "estimate."],
    chapters: ["The moving brief", "Services & language", "The estimate form", "The follow-up call"],
    takeaway: "One move, two addresses, and a different set of questions for each building.",
    image: "aka-moving.png",
    crop: [442, 650, 700, 296],
    caption: "Pickup and drop-off each have their own floor and elevator fields.",
  },
  "the-ultrasound-source": {
    title: ["From search", "to quote."],
    chapters: ["Buyer intent", "Comparing models", "Pricing & financing", "Product inquiries"],
    takeaway: "One buyer starts with a model number. Another starts with a clinical need.",
    image: "store-tuss.png",
    crop: [186, 632, 924, 395],
    caption: "Two GE Logiq e listings show the monthly payment and purchase price separately.",
  },
  "deliver-my-motor": {
    title: ["Both sides", "of delivery."],
    chapters: ["Owners & carriers", "Posting a delivery", "Evaluating offers", "Booking the trip"],
    takeaway: "The buyer has a collection deadline. The driver has a route to plan.",
    image: "deliver-my-motor.png",
    crop: [985, 400, 390, 337],
    caption: "Recently accepted jobs give carriers a sample of routes, distances, and fees.",
  },
} as const;

function CaseStory({ study, story }: { study: CaseStudy; story: typeof stories[keyof typeof stories] }) {
  const [x, y, width, height] = story.crop;
  const [imageWidth, imageHeight] = "dimensions" in story ? story.dimensions : [1600, 1200];
  return (
    <section id="case-study" aria-labelledby="case-story" className="relative z-10 scroll-mt-20 border-t border-black/10 px-5 py-12 sm:px-6 lg:px-12 lg:py-24 dark:border-white/10">
      <div className="mx-auto grid max-w-[1400px] items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] lg:gap-[7%]">
        <div className="relative isolate lg:top-28 lg:[@media(min-height:680px)]:sticky">
          <div aria-hidden className="pointer-events-none absolute -left-12 -top-10 -z-10 h-64 w-full rounded-full bg-gradient-to-r from-[#6324FC]/15 to-[#00E5FF]/10 blur-3xl" />
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-[#6324FC] dark:text-[#00E5FF]">
            <span aria-hidden className="size-2 rounded-full bg-current shadow-[0_0_12px_currentColor]" />Case study
          </div>
          <h2 id="case-story" className="mt-6 font-heading text-[clamp(2.5rem,8vw,4rem)] uppercase leading-[0.96] tracking-tighter lg:text-[clamp(2.6rem,4.45vw,4.75rem)]">
            {story.title[0]}<br /><span className="italic text-[#6324FC] dark:text-[#A889FF]">{story.title[1]}</span>
          </h2>
          <StudyIndex chapters={story.chapters} />
        </div>
        <div className="min-w-0 sm:pr-16 lg:border-l lg:border-black/10 lg:pl-[9%] 2xl:pr-8 dark:lg:border-white/10">
          {story.chapters.map((chapter, index) => (
            <article key={chapter} id={"chapter-" + (index + 1)} className="scroll-mt-28 border-b border-black/10 py-10 first:pt-0 last:border-0 last:pb-0 sm:py-14 dark:border-white/10">
              <div className="mb-5 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.16em] text-[#6324FC] dark:text-[#00E5FF]">
                <span>0{index + 1}</span><span className="h-px w-9 bg-current" />{chapter}
              </div>
              {study.sections.slice(index * 2, index * 2 + 2).map(({ heading, body }, part) => (
                <div key={heading}>
                  {part === 0 ? (
                    <h3 className="mb-5 text-balance font-heading text-3xl normal-case leading-[1.08] tracking-tight sm:text-4xl xl:text-5xl">{heading}</h3>
                  ) : (
                    <h4 className="mb-3 mt-8 font-heading text-2xl normal-case leading-tight tracking-tight sm:text-3xl">{heading}</h4>
                  )}
                  <div className="space-y-4 text-base leading-[1.75] text-neutral-700 lg:text-lg lg:leading-[1.75] dark:text-neutral-300">
                    {(Array.isArray(body) ? body : [body]).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                </div>
              ))}
              {index === 0 && (
                <p className="mt-8 border-l-2 border-[#6324FC] pl-5 font-heading text-2xl italic leading-tight tracking-tight text-[#5220C6] sm:text-3xl dark:border-[#00E5FF] dark:text-[#A889FF]">{story.takeaway}</p>
              )}
              {index === 2 && (
                <figure className="mt-8">
                  <div className="relative mx-auto max-w-full overflow-hidden rounded-2xl border border-black/10 bg-white shadow-lg dark:border-white/10" style={{ aspectRatio: width / height, maxWidth: width }}>
                    <Image unoptimized src={"/assets/" + story.image} alt={story.caption} width={imageWidth} height={imageHeight}
                      className="absolute max-w-none" style={{ width: (imageWidth * 100 / width) + "%", height: "auto", left: (-100 * x / width) + "%", top: (-100 * y / height) + "%" }} />
                  </div>
                  <figcaption className="mx-auto mt-4 text-center text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{story.caption}</figcaption>
                </figure>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectDetails({ slug }: { slug: string }) {
  const study = caseStudies[slug];
  const story = stories[slug as keyof typeof stories];
  if (study && story) return <CaseStory study={study} story={story} />;
  const sections = notes[slug];
  if (!sections) return null;
  return (
    <section aria-label="Project details" className="relative z-10 border-t border-black/5 px-5 py-10 sm:px-6 sm:py-12 lg:px-12 lg:py-16 dark:border-white/5">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#6324FC] sm:mb-8 sm:text-sm dark:text-[#00E5FF]">
          <span aria-hidden="true" className="size-2 rounded-full bg-current" />
          Project details
        </div>
        <div className="grid items-start gap-8 md:grid-cols-2 lg:gap-16">
          {sections.map(({ heading, body }) => (
            <div key={heading} className="min-w-0 space-y-4">
              <h2 className="font-heading text-2xl leading-tight tracking-tight normal-case sm:text-3xl lg:text-4xl">{heading}</h2>
              {(Array.isArray(body) ? body : [body]).map(paragraph => (
                <p key={paragraph} className="text-base leading-relaxed text-neutral-700 lg:text-lg dark:text-neutral-300">{paragraph}</p>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Page-specific editorial copy. Keep this server-side and out of the archive and home page.
type ProjectNotes = readonly [
  { heading: string; body: string },
  { heading: string; body: string }
];

const notes: Record<string, ProjectNotes> = {
  "the-ultrasound-source": [
    {
      heading: "How a clinic narrows the search",
      body: "A clinic replacing a familiar device may already know its model number. A practice buying its first portable system has a different starting point. The catalog lets one buyer look by brand while another browses by application. Both can reach the same product page without learning a new set of terms.",
    },
    {
      heading: "What belongs next to a quote request",
      body: "On the Samsung HM70 EVO page, the machine photo, model name, and description sit together beside the quote button. A buyer can check which device they’re asking about before contacting the supplier. The resource center gives people who are still researching a separate place to read about ultrasound equipment.",
    },
  ],
  "aka-moving": [
    {
      heading: "Two moves, two sets of questions",
      body: "Someone moving out of an apartment may be thinking about stairs, parking, and furniture. An office manager needs to coordinate equipment and keep downtime to a minimum. The home and commercial moving pages give each reader a relevant place to start, even when both moves happen on the same Montreal street.",
    },
    {
      heading: "Getting an estimate in either language",
      body: "A visitor may be checking services on a phone while walking through the space they plan to move. The mobile navigation keeps the language choice close to the service options. A French or English speaker can review the type of move and then ask the team for an estimate.",
    },
  ],
  "deliver-my-motor": [
    {
      heading: "Planning a vehicle pickup",
      body: "A car bought in another city raises an immediate question. Who can collect it and deliver it to the right address? The customer side of Deliver My Motor starts with the trip. Vehicle owners can describe the transport they need and look through the available delivery services.",
    },
    {
      heading: "Looking at the trip from both sides",
      body: "A transporter deciding whether to take a job needs to know how it fits an existing route. A vehicle owner choosing a carrier wants to know how earlier deliveries went. Separate views give carriers a place to find work and give customers access to transporter reviews when weighing a quote.",
    },
  ],
  "salam-medical": [
    {
      heading: "Where a family starts",
      body: "A family looking for care at home in Jeddah may know the service they need long before they know a doctor’s name. The Arabic service directory gives them a place to start. Home testing has its own page, so someone looking for that option can go straight to the relevant information.",
    },
    {
      heading: "Moving from a service to an appointment",
      body: "The right-to-left layout continues from service descriptions through doctor profiles and the appointment request. A visitor can read about the available care, check a provider’s profile, and decide whom to contact. That sequence is especially useful when one family member is arranging a visit for another.",
    },
  ],
  "ultrasound-battery": [
    {
      heading: "Starting with the machine",
      body: "A clinic employee looking for a replacement might have a machine model written on a service ticket and very little information about its battery. Organizing the store around the equipment gives that buyer a useful search term from the start. A broad category like replacement batteries would leave most of the comparison work to the shopper.",
    },
    {
      heading: "Checking the part before ordering",
      body: "Two batteries can look similar in a product photo. The useful distinction is which machine each listing names. Keeping the equipment reference close to the product gives a purchasing team something specific to compare with its inventory records and a model name to quote if it needs to ask the supplier a question.",
    },
  ],
  "across-canada-movers": [
    {
      heading: "Planning around a route",
      body: "A family moving from Montreal to another province has to coordinate two addresses and a moving date. The first thing they need to establish is whether the company handles a move of that distance. The site puts long-distance moving at the center of the page so visitors can judge the fit early.",
    },
    {
      heading: "When to ask for a price",
      body: "A visitor who has already settled on a route can go to the quote request. Someone still planning the move can first read through the services and work out what to ask about. The two paths serve different stages of the same decision, from an initial search to a conversation with a mover.",
    },
  ],
  "montreal-moving": [
    {
      heading: "Explaining the offer up front",
      body: "A Montreal resident who sees a cashback offer will want to understand how it relates to hiring a mover. The opening section pairs the offer with the invitation to describe the move. That gives the promotion a clear context before the visitor starts looking at quotes.",
    },
    {
      heading: "Comparing local options",
      body: "Imagine arranging the same apartment move with two different companies. Comparing their prices only makes sense if both are quoting for the same job. The page introduces the move details first, then explains how the customer can request quotes and compare the options that come back.",
    },
  ],
  "prime-ifs": [
    {
      heading: "Finding a product family",
      body: "A maintenance buyer may arrive with a part name from an old order. An engineer might start with a connection that needs to accommodate movement. Separate categories for flexible metal hoses, industrial hoses, and expansion joints let readers start with the terminology that matches the job in front of them.",
    },
    {
      heading: "Preparing a technical inquiry",
      body: "Selecting a family is only the first decision in an industrial purchase. The buyer still needs to discuss the application and specifications with the supplier. A dedicated product category gives both sides a shared point of reference, whether the buyer is replacing an existing assembly or researching a new installation.",
    },
  ],
  "sps-foods": [
    {
      heading: "Shopping from a list",
      body: "A returning customer may know exactly which rice or flour to buy. Search gives that person a quick way back to the item. For a shopper planning dinner as they go, the grocery categories offer a familiar alternative. They can browse the vegetable selection before deciding what else belongs in the basket.",
    },
    {
      heading: "Making room for weekly offers",
      body: "A changing promotion can be useful even to a shopper who usually buys the same staples. The weekly offers give customers a place to look for a deal, while the regular categories remain available for the rest of the shopping list. Both ways of browsing are visible in the store.",
    },
  ],
  "hostorient": [
    {
      heading: "A name and a place to host it",
      body: "Someone starting a business may begin with a domain name. A website owner moving an existing site may already have one. HostOrient gives the first visitor a domain search and the second a way to go straight to the hosting plans. The homepage makes those two tasks easy to distinguish.",
    },
    {
      heading: "Comparing hosting locations",
      body: "Bangladesh and US hosting options give customers a concrete starting point for comparing plans. For a business that serves customers in one market and operates from another, the location deserves a closer look. The plan listings give that discussion a specific service to refer to before the buyer makes a choice.",
    },
  ],
  "hexazn": [
    {
      heading: "Choosing a level of hosting",
      body: "The owner of a small website and the administrator of several applications may both search for hosting. Their questions quickly diverge. The service navigation gives web hosting, virtual private servers, and dedicated servers distinct entry points, so each visitor can start with the type of environment they have in mind.",
    },
    {
      heading: "From service type to plan",
      body: "A visitor considering a VPS can explore that category before comparing it with a dedicated machine. Keeping these choices at the service level makes the first comparison manageable. Once the buyer has picked a category, the details of the plans within it become the next useful thing to read.",
    },
  ],
  "str-assistance": [
    {
      heading: "A host’s daily workload",
      body: "A short-term rental host might be answering guest questions between checkouts or trying to coordinate work across several properties. The site identifies rental hosts as its audience early. From there, a host can read about virtual assistance with their own daily routine in mind and pick out the tasks they would like to discuss.",
    },
    {
      heading: "Setting up a useful first call",
      body: "A host with one listing may need help at particular times of day. Someone managing several rentals may have an entire routine to hand over. The consultation invitation follows the service explanation, giving both visitors a chance to think through their properties, schedules, and priorities before the call.",
    },
  ],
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

export function ProjectDetails({ slug }: { slug: string }) {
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
              <p className="text-base leading-relaxed text-neutral-700 lg:text-lg dark:text-neutral-300">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

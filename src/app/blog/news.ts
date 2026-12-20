import type { StaticImageData } from "next/image";
import brandIdentity from "@/assets/news/article-brandIdentity.webp";
import packaging from "@/assets/news/article-packaging.webp";
import studio from "@/assets/news/article-studio.webp";
import mockups from "@/assets/news/article-mockups.webp";
import socialGraphics from "@/assets/news/article-socialGraphics.webp";
import websiteMobile from "@/assets/news/website-mobile.webp";
import brandIdentityCard from "@/assets/news/optimized/brand-identity.webp";
import packagingCard from "@/assets/news/optimized/packaging-design.webp";
import studioCard from "@/assets/news/optimized/studio-setup.webp";
import mockupsCard from "@/assets/news/optimized/brand-mockups.webp";
import socialGraphicsCard from "@/assets/news/optimized/social-media.webp";
import websiteMobileCard from "@/assets/news/optimized/website-mobile-design.webp";

export type Section = {
  heading: string;
  paragraphs: string[];
  subheading?: string;
  details?: string[];
  bullets?: string[];
};

export type Story = {
  slug: string;
  previousSlug: string;
  related: string[];
  title: string;
  category: string;
  summary: string;
  description: string;
  image: StaticImageData;
  cardImage: StaticImageData;
  imageAlt: string;
  intro: string;
  sections: Section[];
  status: "draft" | "published";
  author: string;
  datePublished: string;
};

// Set status to "published" only after verifying the byline and ISO date (YYYY-MM-DD).
export const news: Story[] = [
  {
    slug: "packaging-design-tips",
    previousSlug: "packaging-that-is-easy-to-read",
    related: ["brand-mockups", "brand-identity-beyond-logo"],
    status: "draft",
    author: "",
    datePublished: "",
    title: "How to Design Packaging That Sells Your Product",
    category: "Packaging Design",
    summary: "Simple packaging design principles that make your product stand out on UK shelves.",
    image: packaging,
    cardImage: packagingCard,
    imageAlt: "Custom product packaging and label designs for tea and honey",
    description: "Plan packaging for UK shelves and online shops. Learn how to organise the front label, distinguish flavours and test a sample before you order a print run.",
    intro: "Imagine a shopper picking up a jar of your chilli honey. They can see the honeycomb illustration and your name in gold, but they have to turn the jar round to find out how hot it is. If they’re buying a gift for someone who loves a little heat, that’s the detail that could settle the decision.",
    sections: [
      {
        heading: "Find the question your packaging needs to answer",
        paragraphs: [
          "Start by listening to the questions people ask at your market stall, in emails and through your online shop. Write down their exact words. If people keep asking whether the honey is mild enough for a cheese board, you have a useful clue about what to put on the front.",
          "Pick a specific place where you want the product to sell. A jar at a farm shop might sit three shelves above eye level. A gift set could lie flat on a table. A customer scrolling through your online shop might see just the front label in a small photograph. Sketch what’s visible in each setting."
        ],
        subheading: "Give the front label a reading order",
        details: [
          "Try laying out the label in plain black type first. This makes it easier to judge whether the words can do their job before you bring in colour, foil or illustration. For the honey range, give each line a distinct purpose."
        ],
        bullets: [
          "Name the product in familiar language, such as ‘Chilli honey’.",
          "Describe the flavour or strength in words a customer can compare across jars.",
          "Give the maker’s name a consistent position so returning customers can spot it.",
          "Use a short serving suggestion, such as ‘Drizzle over baked camembert’, if it helps someone picture using the product."
        ]
      },
      {
        heading: "Design the whole range together",
        paragraphs: [
          "Line up the mild, hot and extra hot labels. Choose a feature that stays the same across all three, such as a distinctive illustration style or the outline of the label. Then choose what changes. A written heat level paired with a different colour gives shoppers two ways to pick the right jar.",
          "Ask your designer to try the longest product name you expect to use. ‘Smoked garlic and chilli honey’ will soon reveal whether there’s enough space for another flavour. Agree on a two-line version now so a future launch can keep the same lettering size as the rest of the range."
        ]
      },
      {
        heading: "Wrap a paper sample round the actual product",
        paragraphs: [
          "Get the label template from your printer and print a copy at actual size. Cut it out and wrap it round a filled jar with the lid on. Stand it beside other jars and read the front from a few steps away. Pay attention to the letters at either end of the product name. On a narrow jar, they can disappear round the curve.",
          "Put two more jars behind the first and look down at them from above. If the lids are the only part you can see, a small flavour marker on top could help both shoppers and the person packing online orders. Try a paper sticker before adding another item to your print quote."
        ],
        subheading: "Run a simple shelf test",
        details: [
          "Ask someone unfamiliar with the range to choose a jar for a friend who likes mild flavours. Watch where they look and which jars they turn over. Ask what made them pick that one. If the illustration suggested a hotter flavour than you intended, test a second version with a smaller chilli motif."
        ]
      },
      {
        heading: "Check the online shop before you print",
        paragraphs: [
          "Photograph the sample on a phone and drop it into a copy of your product listing. View the full range together at normal shopping size. If two flavours look identical, try moving the strength label into a clearer area and repeat the photograph from the same angle.",
          "Send your designer the shelf photographs, the listing preview and a short note about where people hesitated. Agree which changes to test, then order a proof on the intended label material. Take that proof back to the shelf for one last check under the shop lights."
        ]
      }
    ],
  },
  {
    slug: "social-media-graphics",
    previousSlug: "social-graphics-for-small-screens",
    related: ["motion-graphics-planning", "brand-identity-beyond-logo"],
    status: "draft",
    author: "",
    datePublished: "",
    title: "How to Design Social Media Graphics That Get Engagement",
    category: "Social Media",
    summary: "Design tips for scroll-stopping posts on Instagram, Facebook and LinkedIn.",
    image: socialGraphics,
    cardImage: socialGraphicsCard,
    imageAlt: "Social media graphics for food and retail promotions shown around a smartphone",
    description: "Follow a Leeds bakery example to design social media graphics that answer customer questions, invite useful replies and stay readable on a phone.",
    intro: "Your Leeds bakery posts a photograph of a croissant fresh from the oven. The likes come in, but you were hoping for orders for office breakfasts. The office manager who needs to feed twelve colleagues on Friday still has three questions. How much should she order? Can she collect it on the way to work? How far ahead does she need to book?",
    sections: [
      {
        heading: "Choose the response you want from a customer",
        paragraphs: [
          "When you brief a graphic designer, finish the sentence “After seeing this post, someone should be able to…” For the bakery, a useful answer might be “choose a box size and send us their collection day”. That gives the designer a clear reason to show the boxes side by side.",
          "Decide what engagement means for this particular post. A save might be useful for a guide people will need later. A message with a headcount and a collection time is a stronger sign that someone is ready to place an order. Pick one response to guide the design and write the invitation before choosing a photograph."
        ]
      },
      {
        heading: "Use the photograph to explain the choice",
        paragraphs: [
          "Lay out your actual products in their boxes and photograph them from above. Keep the camera at the same height for both sizes so the comparison is fair. Leave a gap between the boxes and a clear area at the top for the headline. If you’re commissioning a shoot, sketch this layout for the photographer.",
          "Try the headline “Breakfast for six or twelve?” Set the number of pastries beside each box and check that the portions shown match what customers can order. A small brand mark on the tissue paper can tie the photograph to the bakery without competing with the labels."
        ],
        subheading: "Give each slide a job",
        details: [
          "If the first graphic feels crowded, divide the information across a short carousel. Each slide should make sense to a colleague who receives it as a screenshot."
        ],
        bullets: [
          "Show the two boxes together and label the quantities clearly.",
          "Open one box for a closer look at the selection and list what’s included.",
          "Give the collection point, ordering deadline and a simple invitation to message the bakery."
        ]
      },
      {
        heading: "Check the design on a phone",
        paragraphs: [
          "Send the exported graphic to your phone and open it at the size you’d normally see in a feed. Hold the phone at a comfortable distance. If the label disappears into a flaky pastry or a patterned tablecloth, move it onto a solid patch of colour. Enlarging every word can make the order of information harder to follow.",
          "Show a colleague the design briefly, then put the phone down. Ask which box they’d choose for their team and how they’d order it. Pay attention to the words they use. If they describe a box of twelve as twelve boxes, the quantity label needs another pass.",
          "Repeat the essential ordering details in the caption so customers can copy them. Add alternative text that describes the comparison and includes any useful wording that appears only in the image."
        ],
        subheading: "Adapt the same idea for different audiences",
        details: [
          "For an Instagram Story, try stacking the boxes vertically and check that the reply controls leave the collection details visible. For a local Facebook group, put the neighbourhood near the headline. On LinkedIn, an office organiser might appreciate a short ordering checklist they can pass on to a colleague."
        ]
      },
      {
        heading: "Let the replies shape your next graphic",
        paragraphs: [
          "Keep a short record of the enquiries the post prompts. Separate messages that contain enough information to start an order from questions about missing details. If several people ask whether they can collect before a morning meeting, try putting the earliest collection time beside the headline next time.",
          "Keep the photograph and offer consistent while you try the new wording. Compare posts over similar ordering periods and note anything unusual, such as a bank holiday. Look at the questions you still have to answer. Those are useful notes to take into your next design brief."
        ]
      }
    ],
  },
  {
    slug: "motion-graphics-planning",
    previousSlug: "motion-graphics-for-brand-campaigns",
    related: ["social-media-graphics", "design-studio-setup"],
    status: "draft",
    author: "",
    datePublished: "",
    title: "How to Plan Motion Graphics for Social Media",
    category: "Motion Design",
    summary: "A simple plan for turning your brand into short, eye-catching animations.",
    image: websiteMobile,
    cardImage: websiteMobileCard,
    imageAlt: "Website and mobile app designs displayed on laptops and smartphones",
    description: "Plan a social media animation with a storyboard, a timed rough cut and a sound-off review. See how a garden centre could demonstrate its plant finder.",
    intro: "A customer is standing in a garden centre with a photo of a shady balcony. They need to know which plants might suit it. If your shop has a plant finder on its website, a short animation can show them exactly where to tap. The most useful moment in that film might be the second the list of plants changes.",
    sections: [
      {
        heading: "Find the moment that needs movement",
        paragraphs: [
          "Before commissioning motion graphics for social media, write down what changes on screen and why the viewer should care. In the garden centre example, choosing a light level narrows the list of plants. Seeing that change makes the filter easier to understand.",
          "Try explaining your idea with two sketches. Draw the screen just before the customer acts, then draw what they see afterwards. Circle the difference. That’s where you’ll want the viewer to look as the animation plays.",
          "Collect the material your designer will need to show that change accurately. For a website demonstration, supply a recording of the real journey on a phone, the original product photographs and the current wording of the controls. Use a demonstration account with no customer details visible."
        ]
      },
      {
        heading: "Sketch a storyboard with a time budget",
        paragraphs: [
          "A storyboard is a sequence of still pictures showing what happens in each shot. A pen and a folded sheet of paper will do. Under each frame, write the exact words on screen, what moves and roughly how long the shot lasts."
        ],
        subheading: "A twelve-second plan for the plant finder",
        details: [
          "These timings give the team a starting point for a rough cut. Allow extra time wherever a viewer needs to read a label or follow a change."
        ],
        bullets: [
          "Opening two seconds. Show a balcony in shade with the question “What will grow here?”",
          "Next three seconds. Cut to the plant finder. Keep the phone still while a single pointer selects the shade filter.",
          "Following four seconds. Let the results settle. Hold on a plant photograph and its name so the viewer can connect the choice to the result.",
          "Final three seconds. Return to the balcony with the chosen plant in place. Invite viewers to try the plant finder and show where to find it."
        ]
      },
      {
        heading: "Play the sketches back at real speed",
        paragraphs: [
          "Put the drawings into a simple slide show or video editor and set each shot to its planned duration. Designers call this timed storyboard an animatic. It’s an inexpensive way to find out whether the film makes sense before anyone spends time polishing transitions.",
          "Watch it once with the sound off. Ask someone unfamiliar with the site to point out which control they would use for their own balcony. If they miss the tap, try pausing just before it. A brief still moment can make the next movement easier to follow.",
          "Read any voiceover aloud while the sketches play. If you rush through the last sentence, shorten the script or extend the shot. Leave room for captions from the start and check that they never cover the control you’re demonstrating."
        ]
      },
      {
        heading: "Plan the versions you’ll actually use",
        paragraphs: [
          "List the places where the film will appear. A tall video can show a whole phone with the headline above it. A square post may need a closer view of the filter and the first few results. Sketch both arrangements while it’s still easy to move the elements around."
        ],
        subheading: "Run a final viewing test",
        details: [
          "Open each export in its intended placement on a phone. Check the first frame with playback paused, then let the film run twice. Look for text hidden by interface controls, a jarring jump when the film repeats or a result that disappears before you can read it.",
          "Finally, follow the invitation yourself. Open the plant finder from the route shown in the film and try the same selection. If the website uses a different label or sends visitors to another screen first, update the sequence before scheduling the post. The customer should recognise the very first step."
        ]
      }
    ],
  },
  {
    slug: "brand-identity-beyond-logo",
    previousSlug: "brand-identity-beyond-the-logo",
    related: ["brand-mockups", "packaging-design-tips"],
    status: "draft",
    author: "",
    datePublished: "",
    title: "How to Build a Brand Identity Beyond the Logo",
    category: "Branding",
    summary: "Learn how brand identity goes beyond a logo and builds trust with UK customers.",
    image: brandIdentity,
    cardImage: brandIdentityCard,
    imageAlt: "Brand identity examples across packaging, stationery and signage",
    description: "Build a recognisable brand identity for your UK business with practical choices for colour, type, photography and wording across print and digital design.",
    intro: "A customer buys a mug at a makers’ market in York. A few weeks later, they spot a photograph of a bowl in a local gift guide. The potter’s name is tucked away in the credits, yet the customer recognises the work. What helped them make the connection?",
    sections: [
      {
        heading: "Find what customers already remember",
        paragraphs: [
          "A brand identity is the combination of visual and verbal choices people associate with your business. A logo is one of those choices. Others include the way you photograph a product, the lettering on a parcel and the words you use to explain how something is made.",
          "To find a starting point, put a handful of recent orders, enquiries and customer photographs side by side. Look for details people mention when they ask for a product again. If you run a service business, listen to how a returning customer describes you to a colleague. Write down the exact words they use.",
          "For the potter, a useful clue might be a request for ‘the mug with the two blue brushstrokes’. That detail belongs to the work itself. Try a pair of loose blue lines on a price card and see whether the connection feels natural."
        ]
      },
      {
        heading: "Give each design choice a job",
        paragraphs: [
          "Once you have a recognisable detail, decide where it earns its place. The two brushstrokes could mark the edge of a swing tag or sit beneath the collection name on a web page. Repeating them behind every paragraph would make the copy harder to read.",
          "Give your colours equally specific roles. A warm off-white could echo the colour of the clay, with dark ink for descriptions and a cobalt accent for links. Show an example of each pairing in your brand guidelines. Underline links so readers can identify them even when colours are hard to distinguish."
        ],
        subheading: "Test the typeface on a packing slip",
        details: [
          "Ask your graphic designer to lay out a long product name, a price in pounds and a delivery address using the proposed typefaces. A bold heading might look handsome on a stall sign. For a packing slip, check that staff can tell a zero from the letter O in a postcode and that prices line up neatly."
        ]
      },
      {
        heading: "Carry the same idea from the stall to the screen",
        paragraphs: [
          "Choose three points in a customer’s journey and design them together. For the pottery example, you could work on a market stall, an online product listing and the parcel that arrives at home. Each gives you a different amount of space and a different question to answer."
        ],
        bullets: [
          "At the stall, hang a sign at eye level. Check from across the aisle whether a visitor can read the business name and pick out the brushstrokes.",
          "On the product page, show the full mug against a familiar background. Include a second photograph of someone holding it so a buyer can judge its size.",
          "Inside the parcel, use the same ink colour and plain language for a short care card. Add the collection name and a simple route back to the shop."
        ]
      },
      {
        heading: "Make the identity easy to use again",
        paragraphs: [
          "Hand a colleague the logo files, colour values, a sample caption and a finished product page. Ask them to create a listing for a serving jug. Watch where they hesitate. A question about how tightly to crop the handle is a good reason to add a photography example to the guide.",
          "Include a few words about tone, too. If the potter explains a glaze by describing how it pools around the rim, use that specific language in the shop description. Save a sample in the template so anyone adding the next collection can hear the same voice.",
          "Finally, cover the business name on the finished pieces, mix in a few examples from other businesses and ask someone to group the ones they think belong together. Ask which details helped them decide. Keep the cues they picked up on and revisit the pieces that felt out of place. You now have a practical brief for the next design you commission."
        ]
      }
    ],
  },
  {
    slug: "brand-mockups",
    previousSlug: "use-brand-mockups-to-test-design",
    related: ["packaging-design-tips", "design-studio-setup"],
    status: "draft",
    author: "",
    datePublished: "",
    title: "Brand Mockups: How to Test Your Design Before Printing",
    category: "Logo and Print",
    summary: "Use mockups to check colours, sizing and layout before you spend on print.",
    image: mockups,
    cardImage: mockupsCard,
    imageAlt: "Brand mockups of business cards, signs, packaging and merchandise",
    description: "Use brand mockups to preview signs, business cards and packaging. Check scale, legibility and print finishes, then give your designer precise feedback.",
    intro: "A shop sign can look beautifully balanced in a photograph taken from across the road. Walk towards the door along the pavement and the projecting sign next door might hide half the name. A useful brand mockup lets you spot that problem while the lettering is still easy to move.",
    sections: [
      {
        heading: "Decide what you need to approve",
        paragraphs: [
          "A mockup shows how a design might look on a real object or in a particular setting. Before commissioning one, finish the sentence ‘I need to know whether…’. Your answer will tell your designer which view to make and what detail to include.",
          "Suppose you’re opening a hair salon on a busy high street. You want new customers to find the entrance, regulars to book their next visit and passers-by to recognise the salon’s name on a gift voucher. Each task needs a different test."
        ],
        bullets: [
          "For the fascia above the shop, ask for a street view that includes neighbouring signs and the entrance.",
          "For the appointment card, ask for a view of both sides at the intended size, with a realistic date and time filled in.",
          "For the gift voucher, show the design partly inside its envelope so you can see which details appear first."
        ]
      },
      {
        heading: "Build the mockup from accurate measurements",
        paragraphs: [
          "Photograph the shopfront from both directions along the pavement. Include the edge of the building, any awning and the window frames. Take a straight-on photograph as well, and give your designer the width and height of the usable sign area. A dimensioned drawing from your sign maker is particularly helpful here.",
          "Ask the designer to place the proposed lettering on the photographs using those measurements. Keep the original photographs alongside the mockups. This makes it easy to notice if a drainpipe has disappeared from the finished scene or if the artwork extends beyond the edge of the fascia."
        ],
        subheading: "Compare one change at a time",
        details: [
          "Try two versions of the sign using the same photograph, crop and lighting. Keep the name at the same size in both. In one version, move the service description from the fascia to the window. Ask someone to find the salon in each picture and tell you what they think it offers. Their answers can help you decide where the description earns its space."
        ]
      },
      {
        heading: "Take small print off the screen",
        paragraphs: [
          "An appointment card can fill a laptop display. On the reception desk it has to fit in a customer’s wallet. Print the flat artwork at 100 per cent, check the dimensions against a ruler and trim the paper to size. Ask a colleague to write a long name and a new appointment in the available spaces.",
          "Try the pen the receptionist actually uses. If you’re considering a coated card, ask the printer for a sample of that stock and try the pen again. Leave the card for a moment, then slide it into a wallet and check whether the ink smudges. You may want to keep the writing side uncoated."
        ],
        subheading: "Ask for a physical colour reference",
        details: [
          "A digital mockup can suggest the effect of gold foil on a dark green voucher. Tilt a real foil sample under the salon lights to judge how bright it becomes and whether fine lines remain visible. Ask the printer which parts of the proposed finish they can reproduce in a proof and which need a separate sample."
        ]
      },
      {
        heading: "Turn your observations into print instructions",
        paragraphs: [
          "Write each comment beside the view that prompted it. ‘The appointment time touches the edge when I write 10.30 am’ gives a designer a clear problem to solve. Include a photograph of the handwritten test and mark the space you’d like to gain.",
          "After the changes, compare the latest flat artwork with the approved mockup. Check the spelling, booking address, telephone number and any handwritten fields. Confirm the file name and version with your printer so everyone knows exactly which artwork you’ve signed off."
        ]
      }
    ],
  },
  {
    slug: "design-studio-setup",
    previousSlug: "set-up-a-creative-studio",
    related: ["brand-mockups", "motion-graphics-planning"],
    status: "draft",
    author: "",
    datePublished: "",
    title: "How to Set Up a Studio for Better Design Reviews",
    category: "Design Process",
    summary: "Set up your workspace and process so design feedback is faster and clearer.",
    image: studio,
    cardImage: studioCard,
    imageAlt: "Laptop in a design workspace with brand designs and printed samples",
    description: "Set up a design review space for print proofs, screen layouts and remote feedback. Help your team agree on changes and sign off artwork.",
    intro: "Someone at the back of the room asks for a larger headline. The designer, sitting at the front, thinks it already dominates the page. Both are looking at an A5 leaflet projected onto a wall. Before you change the type, put a copy of the leaflet in each person’s hand.",
    sections: [
      {
        heading: "Set the room up around one decision",
        paragraphs: [
          "You can run a useful design review in a meeting room, a shared studio or a quiet corner of a shop. Start by writing the decision you need on a sheet of paper and placing it where everyone can see it.",
          "Suppose a community arts centre is preparing a programme of evening classes. The team needs to choose a layout that helps a visitor find a suitable class and book a place. That gives the designer a specific task to test. It also tells the venue manager which materials to bring along."
        ],
        subheading: "A small kit for a print and digital review",
        bullets: [
          "A pinboard or clear wall for comparing the proposed layouts at the same height.",
          "An actual leaflet from the venue’s display rack and a printout of each option at finished size.",
          "A phone with the booking page open, plus a laptop for checking artwork in detail.",
          "Removable tape, plain paper and a pen for each reviewer to record first impressions independently."
        ]
      },
      {
        heading: "Recreate the first few moments of use",
        paragraphs: [
          "Fold each printout along the intended creases and put it in the rack beside other leaflets. If the holder hides the lower third of the cover, you have learnt something useful before the meeting even starts. Move the title or choose a different display position and try again.",
          "Pick a table with steady light where people can spread out the open programme. Check for glare from a window or overhead lamp. If your team is choosing between paper finishes, ask the printer for samples to take to the venue. Look at them under the lights visitors will encounter there.",
          "Give each option a short label and a revision number. Use the same labels for printed copies, shared files and the notes you take. If someone joins by video, send the files in advance so they can open each page on their own screen."
        ]
      },
      {
        heading: "Let the artwork answer a question",
        paragraphs: [
          "Invite a colleague who has yet to see the layouts to try a task. You might ask, ‘You’re free on Thursday evenings and you’ve never tried life drawing. Which class would you pick, and how would you book it?’ Give them a little time to explore without pointing out the timetable.",
          "Notice the first page they open and where their finger pauses. Ask them to talk you through what they expect when they follow the booking link. A visitor who finds the right class but lands on a general events page has uncovered a problem that a larger headline alone would leave unresolved."
        ],
        subheading: "Turn an opinion into a change you can check",
        details: [
          "When someone says the page feels busy, ask which detail they struggled to find. Perhaps the tutor’s name and the start time look equally prominent. Try putting times in a separate column, print that spread again and repeat the task with a different class."
        ]
      },
      {
        heading: "Leave a record for the next review",
        paragraphs: [
          "Keep a single copy of the artwork for agreed comments. For each change, note the page, the difficulty someone encountered, the agreed edit and who will check it. A useful note might read, ‘Page four. Beginners missed the experience level. Place it beside each class name. Programme coordinator to check every listing.’",
          "Before everyone leaves, agree who can approve the final artwork and what they still need to see. Put the marked copy and the decision notes in the same shared folder. At the next review, open the revised leaflet at page four and start with the question that prompted the edit."
        ]
      }
    ],
  },
];

// Editorial backlog for future articles.
// Logo Design Cost UK, What Is Brand Identity, Packaging Design Tips,
// Social Media Design Ideas, Print Design Checklist.

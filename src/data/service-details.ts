// Extended, per-service content for the /services/[slug] pages.
// Keyed by the same slug as src/data/services.ts.

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceDetail {
  benefits: string[];
  howItWorks: string[];
  faqs: ServiceFaq[];
}

export const serviceDetails: Record<string, ServiceDetail> = {
  // ─── Face · Injectables ────────────────────────────────────────────
  "forehead-lines": {
    benefits: [
      "Softens horizontal forehead lines",
      "No downtime — return to your day immediately",
      "Natural results that preserve expression",
      "Helps prevent deeper lines over time",
    ],
    howItWorks: [
      "We assess your muscle movement and goals",
      "A few precise neurotoxin injections are placed",
      "Results appear within days and refine over two weeks",
    ],
    faqs: [
      {
        q: "Does it hurt?",
        a: "Most clients feel only a tiny pinch; the treatment takes just minutes.",
      },
      {
        q: "How long does it last?",
        a: "Typically three to four months, after which a quick maintenance visit keeps results fresh.",
      },
    ],
  },
  "frown-lines": {
    benefits: [
      "Smooths the vertical '11s' between the brows",
      "Softens a stern or tired resting expression",
      "Fast treatment with no downtime",
      "Works preventatively as well as correctively",
    ],
    howItWorks: [
      "We evaluate the strength of your frown muscles",
      "Neurotoxin is precisely injected between the brows",
      "Lines soften over the following one to two weeks",
    ],
    faqs: [
      {
        q: "How many units will I need?",
        a: "It varies by muscle strength; we'll recommend a personalized dose at your visit.",
      },
      {
        q: "Is there downtime?",
        a: "None — just avoid rubbing the area for a few hours afterward.",
      },
    ],
  },
  "crows-feet": {
    benefits: [
      "Smooths lines at the corners of the eyes",
      "Brightens and refreshes the eye area",
      "Keeps your smile natural",
      "Quick, comfortable treatment",
    ],
    howItWorks: [
      "We assess the lines around your eyes when you smile",
      "A few small injections are placed at the outer corners",
      "Results develop over the next several days",
    ],
    faqs: [
      {
        q: "Is treatment near the eyes safe?",
        a: "Yes — it's one of the most common, well-established neurotoxin areas when done by a trained injector.",
      },
      {
        q: "How long do results last?",
        a: "Around three to four months for most clients.",
      },
    ],
  },
  "brow-lift": {
    benefits: [
      "Subtly lifts and opens the eyes",
      "Non-surgical with no downtime",
      "Refreshes a tired or heavy brow",
      "Natural, balanced result",
    ],
    howItWorks: [
      "We assess your brow position and eye shape",
      "Neurotoxin relaxes the muscles that pull the brow down",
      "A subtle lift appears over the following days",
    ],
    faqs: [
      {
        q: "How much lift can I expect?",
        a: "A neurotoxin brow lift offers a subtle, natural elevation — ideal for refreshing the eyes without surgery.",
      },
      {
        q: "How long does it last?",
        a: "Typically three to four months.",
      },
    ],
  },
  "lip-flip": {
    benefits: [
      "Creates a fuller-looking upper lip",
      "Softens a 'gummy' smile",
      "No filler required",
      "Quick and subtle enhancement",
    ],
    howItWorks: [
      "We discuss your desired lip appearance",
      "A few units of neurotoxin are placed along the upper lip",
      "The lip gently rolls outward over the next several days",
    ],
    faqs: [
      {
        q: "How is a lip flip different from filler?",
        a: "A lip flip uses neurotoxin to relax the lip muscle for a subtle enhancement, while filler adds actual volume. They can also be combined.",
      },
      {
        q: "How long does it last?",
        a: "A lip flip typically lasts two to three months.",
      },
    ],
  },
  "chin-dimpling": {
    benefits: [
      "Smooths a dimpled or 'pebbled' chin",
      "Softens the lower face",
      "Quick treatment, no downtime",
      "Natural-looking result",
    ],
    howItWorks: [
      "We assess your chin muscle movement",
      "Neurotoxin is injected to relax the overactive muscle",
      "The chin's surface smooths over the following days",
    ],
    faqs: [
      {
        q: "Will it affect my smile?",
        a: "No — it targets only the chin muscle responsible for dimpling, leaving your expression natural.",
      },
      {
        q: "How long does it last?",
        a: "Around three to four months.",
      },
    ],
  },
  "jawline-and-masseter": {
    benefits: [
      "Slims and softens a wide or square jawline",
      "Relieves clenching, grinding, and jaw tension",
      "Can ease related tension headaches",
      "Long-lasting with repeat treatments",
    ],
    howItWorks: [
      "We assess the size and strength of your masseter muscles",
      "Neurotoxin is injected into the masseters",
      "The muscles gradually slim over several weeks",
    ],
    faqs: [
      {
        q: "Does it help with grinding (bruxism)?",
        a: "Yes — relaxing the masseter muscles often relieves clenching, grinding, and associated tension or headaches.",
      },
      {
        q: "When will I see slimming?",
        a: "Jawline slimming develops gradually over four to six weeks as the muscle relaxes.",
      },
    ],
  },
  "lip-filler": {
    benefits: [
      "Adds natural volume and definition",
      "Hydrates and shapes the lips",
      "Fully customizable to your goals",
      "Immediate, long-lasting results",
    ],
    howItWorks: [
      "We discuss your desired shape and volume",
      "Hyaluronic acid filler is injected with a comfort-focused technique",
      "Refreshed lips are visible right away, settling over a few days",
    ],
    faqs: [
      {
        q: "Will my lips look overdone?",
        a: "Not with our approach — we focus on balanced, natural-looking enhancement tailored to your features.",
      },
      {
        q: "How long does lip filler last?",
        a: "Typically six to twelve months depending on the product and your metabolism.",
      },
    ],
  },
  "cheek-filler": {
    benefits: [
      "Restores youthful cheek volume and lift",
      "Softens lines below the cheeks",
      "Enhances facial contour and balance",
      "Immediate, natural-looking results",
    ],
    howItWorks: [
      "We assess your facial structure and volume loss",
      "Filler is strategically placed to restore support",
      "You'll see lift and contour right away",
    ],
    faqs: [
      {
        q: "Does cheek filler lift the face?",
        a: "Yes — restoring cheek support creates a subtle lift that can soften the mid-face and nasolabial folds.",
      },
      {
        q: "How long does it last?",
        a: "Cheek filler often lasts twelve to eighteen months.",
      },
    ],
  },

  // ─── Multi-category sculpting / laser ──────────────────────────────
  morpheus8: {
    benefits: [
      "Tightens skin and refines texture",
      "Improves tone, scars, and laxity",
      "Minimal downtime",
      "Works on both the face and body",
    ],
    howItWorks: [
      "A numbing cream is applied for your comfort",
      "Microneedles deliver radiofrequency energy beneath the skin",
      "Collagen rebuilds over the following weeks and months",
      "A short series delivers optimal results",
    ],
    faqs: [
      {
        q: "How much downtime is there?",
        a: "Most clients have mild redness for a day or two, then can resume normal activities quickly.",
      },
      {
        q: "When will I see results?",
        a: "Skin improves over several weeks as new collagen forms, with continued results over months.",
      },
    ],
  },
  "laser-hair-removal": {
    benefits: [
      "Long-term reduction of unwanted hair",
      "Smooth, low-maintenance skin",
      "Fewer ingrown hairs and less irritation",
      "Treats a wide range of face and body areas",
    ],
    howItWorks: [
      "We assess your hair and skin type",
      "The laser targets pigment in the hair follicle",
      "Treated hair sheds over the following weeks",
      "A series of sessions delivers lasting smoothness",
    ],
    faqs: [
      {
        q: "How many sessions will I need?",
        a: "Most clients need a series of six or more sessions, since hair grows in cycles, plus occasional maintenance.",
      },
      {
        q: "Is it painful?",
        a: "Most describe a quick snapping sensation; our technology is designed for comfort.",
      },
    ],
  },
  ipl: {
    benefits: [
      "Fades sun spots and brown discoloration",
      "Reduces redness and visible vessels",
      "Evens and brightens overall tone",
      "Little to no downtime",
    ],
    howItWorks: [
      "We assess your pigmentation and skin tone",
      "Pulses of light target pigment and vessels",
      "Spots darken, then flake away over days",
      "A series delivers the clearest results",
    ],
    faqs: [
      {
        q: "What does IPL feel like?",
        a: "Most clients feel a light, warm snap with each pulse. Treatment is quick and well tolerated.",
      },
      {
        q: "How many treatments are needed?",
        a: "Many clients see great results in three to five sessions, depending on their concerns.",
      },
    ],
  },
  evolve: {
    benefits: [
      "Firms and tones the body",
      "Targets stubborn areas hands-free",
      "Comfortable, relaxing sessions",
      "No downtime",
    ],
    howItWorks: [
      "We identify your target areas and goals",
      "Applicators deliver energy to remodel skin and tissue",
      "You relax during the hands-free treatment",
      "Results build over a series of sessions",
    ],
    faqs: [
      {
        q: "Is Evolve comfortable?",
        a: "Yes — most clients find it relaxing, describing a warming sensation during the hands-free treatment.",
      },
      {
        q: "When will I see results?",
        a: "Results develop gradually over a series of treatments and the weeks that follow.",
      },
    ],
  },
  "underarm-neurotoxin": {
    benefits: [
      "Dramatically reduces underarm sweating",
      "Long-lasting dryness and confidence",
      "Quick treatment with no downtime",
      "Clinically proven for hyperhidrosis",
    ],
    howItWorks: [
      "We map the active sweat area",
      "A series of small neurotoxin injections are placed",
      "Sweat production drops over the following days",
      "Results typically last several months",
    ],
    faqs: [
      {
        q: "How long does it keep me dry?",
        a: "Most clients enjoy noticeably reduced sweating for four to six months or more.",
      },
      {
        q: "Is the treatment uncomfortable?",
        a: "Injections are quick and shallow; most clients tolerate it very well.",
      },
    ],
  },

  // ─── Skin · Microneedling, Facials & Peels ─────────────────────────
  microneedling: {
    benefits: [
      "Softens the appearance of facial acne scars",
      "Refines uneven skin texture",
      "Reduces the look of fine lines",
      "Supports gradual collagen renewal",
    ],
    howItWorks: [
      "We assess your skin, goals, and health history",
      "Your skin is cleansed and topical numbing may be applied for comfort",
      "Fine, sterile needles create controlled microchannels at a customized depth",
      "The skin's natural renewal response develops gradually after treatment",
    ],
    faqs: [
      {
        q: "How is traditional microneedling different from Morpheus8?",
        a: "Traditional microneedling uses fine needles to create controlled microchannels without radiofrequency energy. Morpheus8 combines microneedling with RF energy, so the two treatments work differently and may suit different goals.",
      },
      {
        q: "What should I expect after treatment?",
        a: "Temporary redness, tightness, dryness, sensitivity, or light peeling can occur after microneedling. Recovery varies, and your provider will give you personalized aftercare instructions.",
      },
      {
        q: "Will I need more than one treatment?",
        a: "Some clients may benefit from a series, while others may need a different approach. Your recommended plan will depend on your skin, treatment goals, and response.",
      },
      {
        q: "Is microneedling right for everyone?",
        a: "No. Certain skin conditions, active infections, medical conditions, medications, or a tendency to develop raised scars may affect candidacy. A consultation helps your provider review the benefits and risks for you.",
      },
      {
        q: "How should I care for my skin afterward?",
        a: "Skin may be temporarily more sensitive to sunlight and skincare products. Follow your provider's instructions, use gentle products, and avoid irritating ingredients until your skin has recovered.",
      },
    ],
  },
  "dermaplane-facial": {
    benefits: [
      "Instantly smoother, brighter skin",
      "Removes peach fuzz and dead skin",
      "Better skincare and makeup application",
      "No downtime",
    ],
    howItWorks: [
      "Your skin is cleansed and prepped",
      "A sterile blade gently exfoliates the surface",
      "Nourishing products are applied to finish",
    ],
    faqs: [
      {
        q: "Will my hair grow back thicker?",
        a: "No — dermaplaning removes fine vellus hair, which grows back exactly as before, not thicker or darker.",
      },
      {
        q: "How often should I get it?",
        a: "Every three to four weeks works well for maintaining smooth, glowing skin.",
      },
    ],
  },
  "microdermabrasion-facial": {
    benefits: [
      "Refines texture and unclogs pores",
      "Brightens a dull complexion",
      "Gentle with no downtime",
      "Improves product absorption",
    ],
    howItWorks: [
      "Your skin is cleansed and assessed",
      "Gentle exfoliation buffs away dead skin",
      "Hydrating, soothing products complete the treatment",
    ],
    faqs: [
      {
        q: "Is it suitable for sensitive skin?",
        a: "It's gentle and customizable; we'll adjust the intensity to suit your skin.",
      },
      {
        q: "How many treatments will I need?",
        a: "A series often yields the best results, with maintenance every few weeks.",
      },
    ],
  },
  "signature-facial": {
    benefits: [
      "Fully customized to your skin",
      "Deep cleansing and nourishment",
      "A relaxing, restorative experience",
      "Glowing, balanced results",
    ],
    howItWorks: [
      "We analyze your skin and goals",
      "A tailored routine of cleansing, exfoliation, and treatment is performed",
      "Targeted serums and masks address your needs",
    ],
    faqs: [
      {
        q: "What makes it 'signature'?",
        a: "It's fully personalized — we customize every step to your skin's needs that day for the best result.",
      },
      {
        q: "How often should I come in?",
        a: "A facial every four to six weeks helps maintain healthy, glowing skin.",
      },
    ],
  },
  "luminate-facial": {
    benefits: [
      "Targets dullness and uneven tone",
      "Reveals brighter, more radiant skin",
      "Customizable brightening actives",
      "No downtime",
    ],
    howItWorks: [
      "Your skin is cleansed and prepped",
      "Brightening actives and exfoliation are applied",
      "Nourishing products lock in radiance",
    ],
    faqs: [
      {
        q: "Will it help with dark spots?",
        a: "It brightens overall tone and can help with mild discoloration; deeper spots may need peels or IPL.",
      },
      {
        q: "Is there downtime?",
        a: "None — you'll leave glowing and ready for your day.",
      },
    ],
  },
  "retinol-plus-facial": {
    benefits: [
      "Accelerates cell turnover",
      "Smooths texture and fine lines",
      "Refreshes tired skin",
      "Professional-strength results",
    ],
    howItWorks: [
      "Skin is cleansed and prepared",
      "A professional retinol treatment is applied",
      "Soothing, hydrating products finish the facial",
      "Light flaking may follow as skin renews",
    ],
    faqs: [
      {
        q: "Will my skin peel afterward?",
        a: "You may notice light flaking for a few days as skin renews — a normal part of the process.",
      },
      {
        q: "Can I use retinol at home too?",
        a: "Yes, and we'll recommend a routine that complements your in-spa treatments.",
      },
    ],
  },
  "clarify-peel": {
    benefits: [
      "Clears and prevents breakouts",
      "Unclogs and refines pores",
      "Calms acne-prone skin",
      "Reveals clearer skin",
    ],
    howItWorks: [
      "Skin is cleansed and assessed",
      "The clarifying peel solution is applied",
      "Skin is neutralized and soothed, with aftercare guidance",
      "Light peeling may follow over several days",
    ],
    faqs: [
      {
        q: "Is it good for active breakouts?",
        a: "Yes — it's formulated to target congestion and acne-prone skin while calming inflammation.",
      },
      {
        q: "How many peels will I need?",
        a: "A series spaced a few weeks apart typically delivers the best results.",
      },
    ],
  },
  "refine-peel": {
    benefits: [
      "Smooths rough texture",
      "Improves tone and clarity",
      "Versatile for many skin types",
      "Reveals fresher skin",
    ],
    howItWorks: [
      "Skin is cleansed and prepped",
      "A moderate-depth peel is applied",
      "Skin is neutralized and soothed",
      "Exfoliation occurs over the following days",
    ],
    faqs: [
      {
        q: "How much peeling should I expect?",
        a: "Light to moderate flaking for several days is typical as fresh skin emerges.",
      },
      {
        q: "When will I see results?",
        a: "Skin looks fresher within a week, with continued improvement over a series.",
      },
    ],
  },
  "transform-peel": {
    benefits: [
      "Our most intensive resurfacing peel",
      "Targets pigmentation, texture, and aging",
      "Dramatic renewal in fewer treatments",
      "Visibly brighter, smoother skin",
    ],
    howItWorks: [
      "A thorough consultation ensures it's right for you",
      "The advanced peel is carefully applied",
      "Skin visibly exfoliates over several days",
      "Renewed skin is revealed with aftercare support",
    ],
    faqs: [
      {
        q: "How much downtime is involved?",
        a: "Expect several days of visible peeling. We'll prepare you with full aftercare instructions.",
      },
      {
        q: "Who is it best for?",
        a: "It's ideal for deeper concerns like pigmentation, texture, and signs of aging — we'll confirm suitability first.",
      },
    ],
  },

  // ─── Wellness ──────────────────────────────────────────────────────
  "weight-loss-women": {
    benefits: [
      "Medical provider-guided, personalized care",
      "Supportive, judgment-free environment",
      "Collaborative treatment planning and shared decision-making",
      "Built around your health, lifestyle and goals",
      "Convenient in-office and telehealth appointments",
      "Medication delivered directly to your home",
      "At-home medication administration",
      "Ongoing support and monitoring",
      "Long-term weight management and maintenance support",
    ],
    howItWorks: [
      "A consultation and health assessment",
      "A personalized treatment plan developed together",
      "Regular check-ins to monitor progress",
      "Adjustments to keep you on track",
    ],
    faqs: [
      {
        q: "How is this different from fad diets?",
        a: "Rather than following a restrictive or one-size-fits-all diet, medical weight management takes an individualized approach to your health. Your provider works with you to understand your challenges, explore medically appropriate treatment options and develop a realistic plan that fits your lifestyle. Ongoing support allows us to make adjustments together throughout your journey.",
      },
      {
        q: "Will I keep the weight off?",
        a: "While everyone's body responds differently and individual results vary, our goal is to support you beyond your initial weight loss. As you approach your goals, you and your provider will discuss sustainable habits, ongoing support and personalized maintenance strategies to help you maintain your progress.",
      },
      {
        q: "What if I'm not sure whether medical weight loss is right for me?",
        a: "You don't need to have all the answers before scheduling a consultation. Whether you're just beginning to explore your options, have struggled with weight management in the past or are looking for support maintaining your progress, we're here to help. Your consultation is an opportunity to discuss your concerns, ask questions and explore what options may be appropriate for you in a supportive, judgment-free environment.",
      },
      {
        q: "Do you offer telehealth appointments?",
        a: "Yes! We offer both in-office and telehealth appointments to make medical weight management more accessible and convenient. When clinically appropriate, you can meet with your provider, discuss your progress and receive ongoing support from the comfort of your home. Your provider will discuss any necessary lab work or in-person assessments with you.",
      },
      {
        q: "Do I need to come into the office every week for my injections?",
        a: "No! Prescribed weight loss medications can be shipped directly to your home, allowing you to administer your medication at home without the need for routine weekly office visits. Your provider will guide you through proper medication administration, dosing and storage before beginning treatment. With both in-office and telehealth follow-up appointments available, you'll continue to receive personalized guidance and ongoing support throughout your weight management journey.",
      },
    ],
  },
  "weight-loss-men": {
    benefits: [
      "Medical provider-guided, personalized care",
      "Supportive, judgment-free environment",
      "Collaborative treatment planning and shared decision-making",
      "Built around your health, lifestyle and goals",
      "Convenient in-office and telehealth appointments",
      "Medication delivered directly to your home",
      "At-home medication administration",
      "Ongoing support and monitoring",
      "Long-term weight management and maintenance support",
    ],
    howItWorks: [
      "A consultation and health assessment",
      "A personalized treatment plan developed together",
      "Regular progress check-ins",
      "Adjustments as you progress",
    ],
    faqs: [
      {
        q: "What happens at the first visit?",
        a: "Your first visit is an opportunity to have an open, judgment-free conversation about your health and weight management goals. Your provider will review your health history, current medications and any necessary lab work while taking the time to understand your concerns. Together, you'll explore medically appropriate treatment options and discuss what a personalized plan could look like. You'll have the opportunity to ask questions and make an informed decision before beginning treatment.",
      },
      {
        q: "Is it safe?",
        a: "Your health and safety are central to every treatment decision. Your provider will review your medical history, current medications and any necessary lab results before recommending treatment. Potential benefits, risks, side effects and any medical considerations will be discussed so you feel informed and comfortable participating in decisions about your care. Regular follow-up visits allow us to monitor your response and make adjustments as needed.",
      },
      {
        q: "Will I keep the weight off?",
        a: "While everyone's body responds differently and individual results vary, our goal is to support you beyond your initial weight loss. As you approach your goals, you and your provider will discuss sustainable habits, ongoing support and personalized maintenance strategies to help you maintain your progress.",
      },
      {
        q: "What if I'm not sure whether medical weight loss is right for me?",
        a: "You don't need to have all the answers before scheduling a consultation. Whether you're just beginning to explore your options, have struggled with weight management in the past or are looking for support maintaining your progress, we're here to help. Your consultation is an opportunity to discuss your concerns, ask questions and explore what options may be appropriate for you in a supportive, judgment-free environment.",
      },
      {
        q: "Do you offer telehealth appointments?",
        a: "Yes! We offer both in-office and telehealth appointments to make medical weight management more accessible and convenient. When clinically appropriate, you can meet with your provider, discuss your progress and receive ongoing support from the comfort of your home. Your provider will discuss any necessary lab work or in-person assessments with you.",
      },
      {
        q: "Do I need to come into the office every week for my injections?",
        a: "No! Prescribed weight loss medications can be shipped directly to your home, allowing you to administer your medication at home without the need for routine weekly office visits. Your provider will guide you through proper medication administration, dosing and storage before beginning treatment. With both in-office and telehealth follow-up appointments available, you'll continue to receive personalized guidance and ongoing support throughout your weight management journey.",
      },
    ],
  },
  "hrt-women": {
    benefits: [
      "Restores hormonal balance",
      "Improves energy, mood, and sleep",
      "Supports healthy weight and libido",
      "Personalized and closely monitored",
    ],
    howItWorks: [
      "Comprehensive lab testing and consultation",
      "A customized hormone plan based on your results",
      "Treatment with ongoing monitoring",
      "Adjustments to optimize how you feel",
    ],
    faqs: [
      {
        q: "What symptoms can it help?",
        a: "Fatigue, mood changes, weight gain, sleep issues, low libido, and more linked to hormonal shifts.",
      },
      {
        q: "Is it safe?",
        a: "When medically supervised and tailored to your labs, hormone therapy is a safe, established approach.",
      },
    ],
  },
  "hrt-men": {
    benefits: [
      "Optimizes testosterone and hormones",
      "Boosts energy, strength, and focus",
      "Supports libido and body composition",
      "Personalized and closely monitored",
    ],
    howItWorks: [
      "Comprehensive bloodwork and consultation",
      "A customized protocol based on your labs",
      "Treatment with regular monitoring",
      "Ongoing optimization over time",
    ],
    faqs: [
      {
        q: "How do I know if I need it?",
        a: "Symptoms plus lab testing guide the decision. We use comprehensive bloodwork to personalize your plan.",
      },
      {
        q: "When will I feel a difference?",
        a: "Many men notice improved energy and focus within the first weeks of treatment.",
      },
    ],
  },
  empower: {
    benefits: [
      "Supports women's intimate wellness",
      "Comfortable, non-invasive approach",
      "Discreet, compassionate care",
      "Renewed comfort and confidence",
    ],
    howItWorks: [
      "A private, judgment-free consultation",
      "A personalized treatment plan",
      "Comfortable, non-invasive sessions",
      "Follow-up to support your results",
    ],
    faqs: [
      {
        q: "Is the treatment comfortable?",
        a: "Yes — Empower uses a comfortable, non-invasive approach, and your comfort and privacy are our priority.",
      },
      {
        q: "How do I know if it's right for me?",
        a: "A private consultation lets us understand your concerns and recommend whether Empower is a good fit.",
      },
    ],
  },
};

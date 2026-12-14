// Q&A sections added Dec 2026 from real Google searches: Search Console question
// filter (who/what/why/how/... regex) showed these questions bring the post up in
// Google but rarely get clicked. Each question uses the searcher's wording; each
// answer agrees with the post above it. Rendered after the post body as a
// FaqAccordion and emitted as FAQPage schema (see page.tsx).
export interface QuestionAnswer {
  q: string;
  a: string;
}

export const QUESTION_ANSWERS: Record<string, { heading: string; items: QuestionAnswer[] }> = {
  'best-time-to-post-on-instagram-in-uae': {
    heading: 'Best Time to Post on Instagram in the UAE: Quick Answers by Day',
    items: [
      {
        q: 'What is the best time to post on Instagram in the UAE today?',
        a: 'It depends on the day. Monday to Thursday, start with 7:00 PM to 9:00 PM and test lunch (12:00 PM to 2:00 PM). On Friday try 2:00 PM to 5:00 PM or 8:00 PM to 11:00 PM, on Saturday 11:00 AM to 1:00 PM or 7:00 PM to 10:00 PM, and on Sunday 12:00 PM to 3:00 PM or 7:00 PM to 9:00 PM. Then check your own Instagram Insights.',
      },
      {
        q: 'What is the best time to post on Instagram on Friday in the UAE?',
        a: 'Start with 2:00 PM to 5:00 PM, and test 8:00 PM to 11:00 PM for Reels and lifestyle content. Avoid relying on the period around Friday prayers for an important post.',
      },
      {
        q: 'What is the best time to post on Instagram on Saturday in the UAE?',
        a: 'Try 11:00 AM to 1:00 PM, then 7:00 PM to 10:00 PM. Saturday works well for entertainment, shopping, restaurant and community content.',
      },
      {
        q: 'What is the best time to post on Instagram on Sunday in the UAE?',
        a: 'Post between 12:00 PM and 3:00 PM, or between 7:00 PM and 9:00 PM. Sunday suits content that helps people plan their week, such as service reminders, schedules and practical tips.',
      },
      {
        q: 'What is the best time to post on Instagram on Monday in the UAE?',
        a: 'Evening, around 7:00 PM to 9:00 PM, is the best place to start on Monday. Lunch (12:00 PM to 2:00 PM) is a good second window for business updates and educational carousels.',
      },
      {
        q: 'What is the best time to post Instagram Reels in Dubai?',
        a: 'Post Reels between 7:00 PM and 10:00 PM Dubai time, when people have time to watch. On Friday and Saturday, test later slots up to 11:00 PM.',
      },
    ],
  },

  'what-are-banner-ads': {
    heading: 'Frequently Asked Questions About Banner Ads',
    items: [
      {
        q: 'What is a banner ad?',
        a: 'A banner ad is a visual online advert, an image, animation or short video, shown in a fixed-size space on a website or app. It usually sits at the top, side or inside the content of a page, and clicking it takes the viewer to the advertiser’s website.',
      },
      {
        q: 'How do banner ads work?',
        a: 'An advertiser creates the banner and sets the audience and budget on a display network such as the Google Display Network. The network shows the banner on partner websites and apps through a real-time auction. The advertiser pays per click, per thousand views (CPM) or per conversion, such as a form fill or sale.',
      },
      {
        q: 'How do I get banner ads on my website?',
        a: 'If you want to earn money by showing ads, join an ad network such as Google AdSense, add its code to your pages and it fills the ad spaces for you. If you want to advertise your own business on other websites, run a display campaign in Google Ads or a similar platform.',
      },
      {
        q: 'Why use banner ads?',
        a: 'Banner ads build brand awareness at a low cost per view, can target people by interest, location and device, and can show your brand again to people who already visited your website. Every view and click is measurable, so the campaign can be improved as it runs.',
      },
      {
        q: 'What are the most common banner ad sizes?',
        a: 'The most used web sizes are the medium rectangle (300 x 250), leaderboard (728 x 90), large rectangle (336 x 280), wide skyscraper (160 x 600) and the mobile banners (320 x 50 and 300 x 50).',
      },
    ],
  },

  'broadcast-tv-advertising-for-millions': {
    heading: 'Frequently Asked Questions About Broadcast Advertising',
    items: [
      {
        q: 'What is broadcast advertising?',
        a: 'Broadcast advertising is promoting a brand through television or radio, mostly as commercials during programme breaks, but also through sponsorships and product placement. It reaches a large audience at the same moment, which makes it strong for brand awareness.',
      },
      {
        q: 'How do I advertise my business on TV?',
        a: 'Define your audience and goal, choose the channels and programmes that audience watches, and produce a short commercial, usually 15 to 30 seconds. Airtime is booked with the channel or through a media agency, and results are tracked through website visits, calls and searches for your brand during the campaign.',
      },
      {
        q: 'What are the most cost-effective TV advertising options for small and mid-sized brands?',
        a: 'Shorter 15-second spots, off-peak time slots, regional channels and programme sponsorships cost less than prime-time national campaigns. Streaming and connected-TV ads are another option, because they allow smaller budgets and tighter audience targeting.',
      },
      {
        q: 'Is TV advertising still effective?',
        a: 'Yes, for reaching many people quickly and building trust in a brand. It works best combined with digital channels, so people who see the advert can easily find and contact the business online.',
      },
    ],
  },

  'premier-cinema-advertising-company': {
    heading: 'Frequently Asked Questions About Cinema Advertising',
    items: [
      {
        q: 'What is cinema advertising?',
        a: 'Cinema advertising is showing your advert on the cinema screen before the film starts, along with options such as foyer screens, product sampling and film sponsorships. The audience is seated, attentive and watching on a big screen with full sound.',
      },
      {
        q: 'Why advertise in cinemas?',
        a: 'Cinema ads cannot be skipped, they get more attention than most other media, and they can be targeted by cinema location, film type and time of day. This makes cinema well suited to brand launches and premium products.',
      },
      {
        q: 'How much does cinema advertising cost in the UAE?',
        a: 'The cost depends on the number of cinemas and screens, how many weeks the campaign runs, the advert length and the films chosen. Ask for a media plan with a quote based on your target audience and budget.',
      },
      {
        q: 'How long should a cinema advert be?',
        a: 'Cinema adverts are usually 15, 30 or 60 seconds long. The big screen suits longer, story-led adverts more than most other media.',
      },
    ],
  },

  'impact-of-ai-on-marketing-and-advertising': {
    heading: 'Frequently Asked Questions About AI in Marketing',
    items: [
      {
        q: 'How will AI impact marketing?',
        a: 'AI makes marketing faster and more precise. It helps with research, first drafts of content, audience targeting, ad bidding, personalisation and predicting what customers will do next. People are still needed for strategy, creativity and the brand’s voice.',
      },
      {
        q: 'How is AI transforming the business of advertising?',
        a: 'Ad platforms now use AI to choose audiences, set bids and combine headlines, images and videos automatically, for example Google’s Performance Max and Meta’s Advantage+ campaigns. Brands can test far more creative versions and move budget to what works much faster than before.',
      },
      {
        q: 'Will AI replace marketers?',
        a: 'No. AI takes over repetitive work such as reporting, bidding and content variations, while marketers decide the strategy, check the quality and bring local and cultural knowledge that AI does not have.',
      },
      {
        q: 'How can a small business in the UAE start using AI in marketing?',
        a: 'Start small: use AI to plan a content calendar, write ad copy variations and summarise campaign results, and switch on automated bidding in Google or Meta ads. Always review AI output before publishing so it sounds like your brand.',
      },
    ],
  },

  'market-segmentation-and-targeting': {
    heading: 'Frequently Asked Questions About Market Segmentation',
    items: [
      {
        q: 'What is market segmentation?',
        a: 'Market segmentation is dividing a market into groups of customers who share similar needs or characteristics. It lets a business choose the most valuable groups and speak to each one in a way that fits them.',
      },
      {
        q: 'How can a business segment the market?',
        a: 'The four main ways are demographic (age, gender, income), geographic (country, city, area), psychographic (lifestyle, values, interests) and behavioural (buying habits, usage, loyalty). Business-to-business companies also segment by industry, company size and job role.',
      },
      {
        q: 'How do you conduct market segmentation step by step?',
        a: 'Define the market, gather data from sales, website analytics and customer surveys, choose the segmentation criteria, group customers into segments, compare each segment’s size and value, pick the segments to target, and tailor your message and offer to them. Review the segments regularly as the market changes.',
      },
      {
        q: 'What is the difference between segmentation and targeting?',
        a: 'Segmentation splits the market into groups. Targeting is deciding which of those groups to focus on. Positioning then shapes the message for the chosen groups. Together they are known as the STP model.',
      },
    ],
  },

  'how-to-generate-more-leads-uae': {
    heading: 'Frequently Asked Questions About Lead Generation in Dubai',
    items: [
      {
        q: 'How to generate leads in Dubai?',
        a: 'Combine channels: Google Search ads and SEO for people already looking, a complete Google Business Profile for local searches, Instagram and Facebook ads with lead forms, LinkedIn for business-to-business, and a WhatsApp button on your website. Send all of them to a clear landing page and reply to every lead quickly.',
      },
      {
        q: 'How do I get leads for my business in Dubai quickly?',
        a: 'Paid search and social media ads bring the fastest results, often within days of launch. Make sure the landing page has a short form and a WhatsApp option, and respond within the first hour, when a lead is most likely to convert.',
      },
      {
        q: 'How can I advertise my business in Dubai?',
        a: 'Online options include Google Ads, social media ads, SEO, a Google Business Profile and business directories. Offline options include billboards and outdoor media, radio, cinema, print and events. Most businesses get the best results by combining a few channels that their customers actually use.',
      },
      {
        q: 'How do I market a small business in Dubai on a small budget?',
        a: 'Start with a complete Google Business Profile and customer reviews, an active Instagram account with WhatsApp Business, basic local SEO on your website, and a small, tightly targeted ad budget. Track which channel brings real enquiries and put more budget there.',
      },
    ],
  },

  'google-ads-agency-dubai': {
    heading: 'Frequently Asked Questions About Google Ads Agencies in Dubai',
    items: [
      {
        q: 'What does a Google Ads agency in Dubai do?',
        a: 'A Google Ads agency plans and runs your paid campaigns on Google. It researches keywords, writes the ads, sets budgets and bids, targets the right locations and audiences in the UAE, sets up conversion tracking, and keeps improving the campaigns so more of the budget turns into enquiries and sales.',
      },
      {
        q: 'Is Google AdWords the same as Google Ads?',
        a: 'Yes. Google AdWords was renamed Google Ads in 2018. A Google AdWords agency in Dubai and a Google Ads agency in Dubai offer the same service.',
      },
      {
        q: 'How much does Google Ads cost in Dubai?',
        a: 'There is no fixed price. You set a daily budget and pay for clicks, and the cost per click depends on your industry, competition and targeting, usually between AED 3 and AED 25. Agency management is charged separately from the money paid to Google.',
      },
      {
        q: 'Which Google Ads campaigns can you manage?',
        a: 'We manage Google Search, Display, Shopping, Performance Max, YouTube, local and remarketing campaigns, choosing the mix that fits your goal, whether that is leads, online sales or brand awareness.',
      },
      {
        q: 'How long does it take to see results from Google Ads?',
        a: 'Ads can start showing within a day of approval, so traffic arrives quickly. Most campaigns need two to four weeks of data to settle, and results keep improving as budget moves to the keywords and ads that bring real enquiries.',
      },
      {
        q: 'How do I choose the right Google Ads agency in Dubai?',
        a: 'Ask for examples of results in your industry, check that they set up conversion tracking from day one, make sure the ad account stays in your name, and agree on monthly reports that show leads and sales, not only clicks.',
      },
    ],
  },

  'top-social-media-marketing-agencies-in-dubai': {
    heading: 'Frequently Asked Questions About Social Media Agencies in Dubai',
    items: [
      {
        q: 'What is the best social media agency in Dubai?',
        a: 'There is no single best agency for every business. The right one has worked with brands like yours in the UAE, shows real campaign results, creates content in-house in both English and Arabic, and reports clearly on leads and sales, not only likes. The list above compares ten Dubai agencies to help you choose.',
      },
      {
        q: 'What does a social media marketing agency in Dubai do?',
        a: 'A social media agency plans your strategy, creates posts, Reels and videos, manages your accounts and replies to your audience, runs paid ads on platforms such as Instagram, Facebook, TikTok and LinkedIn, works with influencers, and reports on results every month.',
      },
      {
        q: 'Who should I hire to run Meta ads for my business in the UAE?',
        a: 'Choose an agency or specialist with proven Meta ads experience in your industry. They should set up the Meta Pixel and conversion tracking, show examples of results, and report on enquiries and sales rather than only reach and likes.',
      },
      {
        q: 'How do I choose a social media marketing agency in Dubai?',
        a: 'Check their portfolio and case studies, ask who will create your content and run your ads, agree on clear goals and monthly reporting, and compare what each package includes rather than price alone.',
      },
    ],
  },
};

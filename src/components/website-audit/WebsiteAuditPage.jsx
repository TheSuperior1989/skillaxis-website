import SEO from '../common/SEO';
import {
  PageHero, PainGrid, Deliverables, Steps, ProofBlock, PriceBlock, FaqSection, CtaSection,
} from '../common/ServiceBlocks';
import { getPricing, WEBSITE_AUDIT_PRICE } from '../../data/pricing';
import { faqSchemaFrom, serviceSchema } from '../../data/schema';
import '../cnc-conversions/CNCConversionsPage.css';

const SERVICE = 'Website Audit Report';
const WA = 'Hi, I would like an SEO, GEO and AEO audit report for my website. The address is:';
const tiers = getPricing('website-audit').tiers.map((t) => ({ label: t.label, price: t.price, text: t.desc, featured: t.featured }));
// The schema Offer needs the bare number: 'From R2,500 per website' gives '2500'.
const PRICE_ZAR = WEBSITE_AUDIT_PRICE.replace(/\D/g, '');

const faqs = [
  { q: 'How much does a website audit cost?', a: `${WEBSITE_AUDIT_PRICE}, as a fixed price in writing before we start. Doing the fixes is quoted separately, so you can hand the report to your own developer or ask us for a fixed price on the work.` },
  { q: 'What is the difference between SEO, GEO and AEO?', a: 'SEO is how the classic Google and Bing results find, read and rank your pages. GEO, generative engine optimisation, is whether answer engines such as ChatGPT Search, Perplexity and Gemini can read and quote your site. AEO, answer engine optimisation, covers featured snippets, People Also Ask and voice results.' },
  { q: 'What do you check?', a: '55 signals across the three areas. Every page is read as the server sends it, along with robots.txt, the sitemap, redirects, old addresses and 404 handling. We run Google PageSpeed lab tests on phone and desktop, and live search spot checks on what is indexed and where you rank.' },
  { q: 'Will the audit get my website to number one on Google?', a: 'No, and no honest audit can promise a ranking position. The report shows what is holding the site back and what to fix first. The rankings in it are spot checks on the day of the audit, not rank tracking.' },
  { q: 'Do you do the fixes as well?', a: 'Yes, as a separate fixed-price quote, or your own developer can work from the report. Every item on the priority list is written in plain language with its effort and its impact, so anyone who maintains the site can act on it.' },
  { q: 'How do I know the fixes worked?', a: 'A re-audit after the fixes uses the same rubric as the first report, so the scores compare row for row and you can see which signals moved.' },
];

const WebsiteAuditPage = () => (
  <div className="service-page">
    <SEO
      title="SEO, GEO, AEO Website Audit, Pretoria"
      description={`A fixed-price written report that scores your website out of 30 for SEO, GEO and AEO: 55 signals checked and a priority list. ${WEBSITE_AUDIT_PRICE}.`}
      canonical="/website-audit"
      schema={[
        faqSchemaFrom(faqs),
        serviceSchema('Website SEO, GEO and AEO audit report', 'A written audit report that scores a website out of 30 for search engine, generative engine and answer engine optimisation, with a priority list of fixes.', PRICE_ZAR),
      ]}
    />

    <PageHero
      tag="Website audits · SEO, GEO and AEO · Fixed price"
      title="Find out what Google and the answer engines really see on your website."
      intro="A fixed-price written report that scores your website out of 30: SEO for the classic Google and Bing results, GEO for answer engines such as ChatGPT Search, Perplexity and Gemini, and AEO for featured snippets, People Also Ask and voice results. Every finding is quoted from your own pages, and a priority list tells you what to fix first."
      meta={[`${WEBSITE_AUDIT_PRICE}, fixed`, '55 signals checked', 'PDF and Word, typically 15 pages', 'Re-audit on the same rubric']}
      service={SERVICE}
      waMessage={WA}
      primaryLabel="Request an audit"
    />

    <PainGrid
      title="Why a website that looks fine still brings no enquiries"
      items={[
        { title: 'Search engines read what the server sends', text: 'A page can look complete in your browser and still reach a search engine with its text missing or with the same title as every other page. We read each page the way a crawler receives it.' },
        { title: 'Answers are replacing the list of links', text: 'ChatGPT Search, Perplexity, Gemini and the generated answer at the top of Google quote pages that state specific facts in plain text. If your prices, places and numbers are not in the page, you are not in the answer.' },
        { title: 'Nobody has told you what to fix first', text: 'A list of two hundred warnings helps nobody. You get a ranked list, Critical, High, Medium and Quick Win, each with the effort it takes and the impact it has.' },
      ]}
    />

    <Deliverables
      title="What the report covers"
      lead="One report in plain language, with the evidence quoted from your own pages."
      items={[
        'A score out of 30: SEO, GEO and AEO, each out of 10 on a fixed rubric',
        '55 signals checked, each marked Good, Needs Attention or Missing',
        'Every page of the site read as the server sends it, which is what crawlers and answer engines see',
        'robots.txt, the sitemap, redirects, old addresses and 404 handling',
        'Google PageSpeed lab tests on phone and desktop',
        'Live search spot checks: what is indexed, where you rank for your own name and for one service phrase, and whether the generated answer at the top of Google cites you',
        'A priority list: Critical, High, Medium and Quick Win, each with effort and impact',
        'Delivered as PDF and Word, typically 15 pages',
      ]}
      sideTitle="What the three scores mean"
      sideItems={[
        'SEO: how the classic Google and Bing results find, read and rank the site',
        'GEO: generative engine optimisation, whether answer engines such as ChatGPT Search, Perplexity and Gemini can read and quote it',
        'AEO: answer engine optimisation, for featured snippets, People Also Ask and voice results',
        'The limits are stated in the report: rankings are spot checks, not rank tracking',
      ]}
    />

    <ProofBlock
      alt={false}
      tag="Real results"
      title="From 7 out of 30 to 20 out of 30 on the same rubric"
      situation="A holiday accommodation website scored 7 out of 30 on its first audit, on 29 August 2026."
      work="The report listed what to fix in order of priority. The fixes were made, and the site was audited again on the same rubric so the two reports compare row for row."
      result="On 17 October 2026 the same website scored 20 out of 30."
    />

    <Steps
      title="How an audit runs"
      alt
      steps={[
        { title: 'Send the address', text: 'The website address and the one service you most want to be found for.' },
        { title: 'We read the site', text: 'Every page as the server sends it, the crawl files, redirects, speed tests and live search checks.' },
        { title: 'You get the report', text: 'Scores, the signals with their evidence and the priority list, as PDF and Word.' },
        { title: 'Fix and re-audit', text: 'Your developer or our team does the fixes, quoted separately. A re-audit on the same rubric shows what moved.' },
      ]}
    />

    <PriceBlock service={SERVICE} tiers={tiers} />

    <FaqSection faqs={faqs} alt />

    <CtaSection
      title="Send us your website address"
      text="Tell us the address and the one service you most want to be found for. We reply with a fixed price in writing."
      service={SERVICE}
      waMessage={WA}
    />
  </div>
);

export default WebsiteAuditPage;
